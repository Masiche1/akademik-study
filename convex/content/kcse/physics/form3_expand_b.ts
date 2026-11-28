import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Physics expansion strand B.
 * Covers deeper topics not in form3.ts:
 * wave mechanics (wave equation, superposition, standing waves, beats,
 * Doppler effect), light (interference, diffraction grating, polarisation,
 * spectra), modern physics (photoelectric effect, wave-particle duality,
 * nuclear physics, X-rays), electronics, communication systems and
 * deeper hydrostatics. Question keys prefixed "kcphys3-b-". */

/* ------------------------------------------------------------------ */
/* Wave equation, superposition, standing waves, beats, Doppler         */
/* ------------------------------------------------------------------ */

const wavesDeep = makeConcept({
  slug: "wave-equation-superposition-standing-waves",
  title: "Wave equation, superposition, standing waves, beats and Doppler",
  summary:
    "Apply the wave equation v = fλ and v = sqrt(T/μ), explain superposition and standing waves, and describe beats and the Doppler effect.",
  lesson: {
    objectives: [
      "Apply the wave equation v = fλ to calculate wave speed, frequency and wavelength",
      "Use v = sqrt(T/μ) for waves on stretched strings",
      "Explain superposition and the formation of standing waves",
      "Describe beats and the Doppler effect",
    ],
    explanation: [
      "The wave equation v = fλ relates wave speed v, frequency f and wavelength λ. For waves on a stretched string or wire, v = sqrt(T/μ) where T is tension and μ is mass per unit length — higher tension or lighter string gives faster waves. Frequency is fixed by the source; changing tension changes speed and hence wavelength.",
      "When two waves of the same frequency meet, superposition occurs: displacements add. If a wave reflects back on itself along the same path, incident and reflected waves superpose to form a standing wave with fixed nodes (zero displacement) and antinodes (maximum displacement).",
      "For a string fixed at both ends, only certain wavelengths fit: the fundamental has L = λ/2 giving f1 = v/2L; harmonics are f_n = n v/2L. The first overtone is the second harmonic.",
      "Beats arise when two sources of slightly different frequencies f1 and f2 are heard together: the loudness varies at the beat frequency f = |f1 − f2|. The Doppler effect is the change in observed frequency when source and observer move relative to each other — approaching sources give higher pitch, receding sources lower pitch.",
    ],
    keyFacts: [
      {
        title: "Wave equation",
        statement: "v = fλ; on a string v = sqrt(T/μ).",
      },
      {
        title: "Superposition",
        statement:
          "Displacements of overlapping waves add; nodes and antinodes result.",
      },
      {
        title: "Standing waves",
        statement: "f_n = n v/2L for a string fixed at both ends; f1 = v/2L.",
      },
      {
        title: "Beats",
        statement: "Loudness pulsations at frequency |f1 − f2|.",
      },
      {
        title: "Doppler effect",
        statement:
          "Observed frequency changes with relative motion of source and observer.",
      },
    ],
    workedExample: {
      problem:
        "A wave on a string has frequency 50 Hz and wavelength 4 m. Calculate the wave speed.",
      steps: ["v = fλ = 50 × 4 = 200 m s⁻¹."],
      answer: "v = 200 m s⁻¹.",
    },
    commonMistakes: [
      "Confusing frequency (set by source) with wave speed (set by medium)",
      "Thinking nodes move — in a standing wave nodes are fixed",
      "Forgetting that wavelength changes when speed changes at constant frequency",
      "Adding frequencies instead of subtracting for beat frequency",
    ],
    realLifeLink:
      "A guitar string's pitch changes with tension (v = sqrt(T/μ)); tuning forks produce beats used to tune instruments; the Doppler effect is how radar speed guns work.",
  },
  principles: [
    {
      kind: "formula",
      title: "Wave speed",
      statement:
        "v = fλ for all waves; v = sqrt(T/μ) for waves on a stretched string.",
    },
    {
      kind: "principle",
      title: "Superposition",
      statement:
        "When two waves meet, the resultant displacement is the vector sum of individual displacements.",
    },
    {
      kind: "formula",
      title: "Standing wave harmonics",
      statement:
        "For a string fixed at both ends, f_n = n v/2L with n = 1, 2, 3, ...",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-waves-01",
      "foundation",
      "The wave equation relating speed, frequency and wavelength is:",
      mcq(["v = f/λ", "v = fλ", "v = λ/f", "v = f + λ"], 1),
      "v = fλ",
      ["Speed equals frequency times wavelength.", "State the wave equation."],
    ),
    q1(
      "kcphys3-b-waves-02",
      "foundation",
      "The speed of a wave on a stretched string depends on:",
      mcq(
        [
          "frequency only",
          "tension and mass per unit length",
          "amplitude only",
          "wavelength only",
        ],
        1,
      ),
      "Tension and mass per unit length",
      [
        "v = sqrt(T/μ) — medium properties, not source properties.",
        "What determines wave speed.",
      ],
    ),
    q1(
      "kcphys3-b-waves-03",
      "foundation",
      "The principle of superposition states that when two waves meet:",
      text([
        "the stronger wave destroys the weaker",
        "displacements add at each point",
        "both waves continue unchanged forever",
      ]),
      "The resultant displacement is the sum of the individual displacements",
      [
        "Waves pass through each other and add momentarily.",
        "State superposition.",
      ],
    ),
    q1(
      "kcphys3-b-waves-04",
      "foundation",
      "A node on a standing wave is a point where:",
      mcq(
        [
          "displacement is maximum",
          "displacement is always zero",
          "frequency is maximum",
          "speed is zero",
        ],
        1,
      ),
      "Displacement is always zero",
      ["Nodes are fixed points of zero amplitude.", "Define node vs antinode."],
    ),
    q1(
      "kcphys3-b-waves-05",
      "foundation",
      "An antinode on a standing wave is a point where:",
      mcq(
        [
          "displacement is always zero",
          "displacement is maximum",
          "the wave changes direction",
          "frequency doubles",
        ],
        1,
      ),
      "Displacement is maximum",
      ["Antinodes oscillate with greatest amplitude.", "Define antinode."],
    ),
    q1(
      "kcphys3-b-waves-06",
      "foundation",
      "Beats are heard when:",
      mcq(
        [
          "two identical frequencies sound together",
          "two sources of slightly different frequencies are heard together",
          "a single loud sound is played",
          "two waves travel in opposite directions",
        ],
        1,
      ),
      "Two sources of slightly different frequencies are heard together",
      [
        "Periodic reinforcement and cancellation produce pulsating loudness.",
        "Condition for beats.",
      ],
    ),
    q1(
      "kcphys3-b-waves-07",
      "foundation",
      "The Doppler effect is the change in:",
      mcq(
        [
          "wave speed",
          "observed frequency due to relative motion",
          "amplitude",
          "wavelength in the medium",
        ],
        1,
      ),
      "Observed frequency due to relative motion between source and observer",
      [
        "Approaching source → higher pitch; receding → lower.",
        "Define Doppler effect.",
      ],
    ),
    q1(
      "kcphys3-b-waves-08",
      "foundation",
      "The beat frequency produced by two tuning forks of 256 Hz and 260 Hz is:",
      num(4, "Hz"),
      "4 Hz",
      [
        "f_beat = |f1 − f2| = |256 − 260| = 4 Hz.",
        "Beat frequency is the difference.",
      ],
    ),
    q1(
      "kcphys3-b-waves-09",
      "foundation",
      "A wave of frequency 200 Hz has wavelength 1.5 m. Its speed is:",
      num(300, "m/s"),
      "v = 300 m s⁻¹",
      ["v = fλ = 200 × 1.5 = 300 m s⁻¹.", "Apply v = fλ."],
    ),
    q1(
      "kcphys3-b-waves-10",
      "standard",
      "A wave of speed 340 m/s has wavelength 0.68 m. Its frequency is:",
      num(500, "Hz"),
      "f = 500 Hz",
      ["f = v/λ = 340/0.68 = 500 Hz.", "Rearrange the wave equation."],
    ),
    q1(
      "kcphys3-b-waves-11",
      "standard",
      "A string of mass per unit length 0.01 kg/m is under tension 100 N. The wave speed is:",
      num(100, "m/s"),
      "v = 100 m s⁻¹",
      [
        "v = sqrt(T/μ) = sqrt(100/0.01) = sqrt(10000) = 100 m s⁻¹.",
        "Apply v = sqrt(T/μ).",
      ],
    ),
    q1(
      "kcphys3-b-waves-12",
      "standard",
      "If the tension in a stretched string is quadrupled while μ stays constant, the wave speed:",
      mcq(["halves", "doubles", "quadruples", "stays the same"], 1),
      "Doubles",
      ["v ∝ sqrt(T); sqrt(4) = 2.", "Tension–speed relationship."],
    ),
    q1(
      "kcphys3-b-waves-13",
      "standard",
      "A string fixed at both ends is 1.5 m long and waves travel along it at 150 m/s. The fundamental frequency is:",
      num(50, "Hz"),
      "f1 = 50 Hz",
      [
        "f1 = v/2L = 150/(2 × 1.5) = 150/3 = 50 Hz.",
        "Fundamental mode of fixed string.",
      ],
    ),
    q1(
      "kcphys3-b-waves-14",
      "standard",
      "For the string in question 13, the second harmonic frequency is:",
      num(100, "Hz"),
      "f2 = 100 Hz",
      [
        "f_n = n f1 → f2 = 2 × 50 = 100 Hz.",
        "Harmonics are integer multiples.",
      ],
    ),
    q1(
      "kcphys3-b-waves-15",
      "standard",
      "In the fundamental mode of a string fixed at both ends, the node inside the string is located:",
      mcq(
        [
          "at the centre",
          "at one-quarter of the length",
          "at the ends only",
          "nowhere",
        ],
        0,
      ),
      "At the centre",
      [
        "The fundamental fits half a wavelength: nodes at the fixed ends and one node at the centre, with an antinode midway.",
        "Standing wave pattern.",
      ],
    ),
    q1(
      "kcphys3-b-waves-16",
      "standard",
      "When a wave pulse reaches the end of a string fixed at that end, it:",
      mcq(
        [
          "disappears completely",
          "is reflected and inverted",
          "passes through unchanged",
          "is absorbed by the support",
        ],
        1,
      ),
      "Is reflected and inverted",
      [
        "Fixed end → phase change of 180° on reflection.",
        "Reflection at boundaries.",
      ],
    ),
    q1(
      "kcphys3-b-waves-17",
      "standard",
      "Two waves of frequencies 500 Hz and 504 Hz are sounded together. The beat frequency is:",
      num(4, "Hz"),
      "4 Hz",
      ["f_beat = |500 − 504| = 4 Hz.", "Beat frequency formula."],
    ),
    q1(
      "kcphys3-b-waves-18",
      "standard",
      "A source of sound approaches a stationary observer. The observed frequency is:",
      mcq(
        [
          "lower than the source frequency",
          "higher than the source frequency",
          "equal to the source frequency",
          "zero",
        ],
        1,
      ),
      "Higher than the source frequency",
      [
        "Wavefronts bunch up ahead of an approaching source.",
        "Doppler effect direction.",
      ],
    ),
    q1(
      "kcphys3-b-waves-19",
      "standard",
      "An ambulance moving away from an observer emits sound of frequency 800 Hz. If wave speed is 340 m/s and ambulance speed is 34 m/s, the observed frequency is approximately:",
      num(727, "Hz", 2),
      "f' ≈ 727 Hz",
      [
        "f' = f·v/(v + vs) = 800 × 340/374 ≈ 727 Hz (receding source).",
        "Doppler formula for receding source.",
      ],
    ),
    bq({
      key: "kcphys3-b-waves-20",
      difficulty: "advanced",
      prompt:
        "A string of length 2.0 m fixed at both ends has waves travelling at 200 m/s. (a) Find the fundamental frequency. (b) Find the frequency of the third harmonic. (c) State the number of antinodes in the third harmonic.",
      answer: num(50, "Hz"),
      finalAnswer: "f1 = 50 Hz; f3 = 150 Hz; 3 antinodes",
      steps: [
        ["f1 = v/2L = 200/(2 × 2) = 50 Hz.", "Fundamental mode.", "M1"],
        ["f_n = n f1 → f3 = 3 × 50 = 150 Hz.", "Third harmonic.", "M1"],
        [
          "The nth harmonic has n antinodes → 3 antinodes.",
          "Count antinodes in standing wave.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-b-waves-21",
      "advanced",
      "Two waves of the same frequency and amplitude travelling in opposite directions on a string produce a standing wave. The distance between adjacent nodes is:",
      mcq(["λ/4", "λ/2", "λ", "2λ"], 1),
      "λ/2",
      [
        "Adjacent nodes are half a wavelength apart.",
        "Node spacing in standing waves.",
      ],
    ),
    q1(
      "kcphys3-b-waves-22",
      "advanced",
      "A sound source of frequency 1000 Hz moves towards a stationary observer at 68 m/s in air where wave speed is 340 m/s. The observed frequency is:",
      num(1250, "Hz"),
      "f' = 1250 Hz",
      [
        "f' = f·v/(v − vs) = 1000 × 340/(340 − 68) = 340000/272 = 1250 Hz.",
        "Doppler formula for approaching source.",
      ],
    ),
    q1(
      "kcphys3-b-waves-23",
      "advanced",
      "When a wave travels from a fast medium into a slow medium, its:",
      mcq(
        [
          "frequency increases",
          "frequency stays the same but wavelength decreases",
          "speed and frequency both decrease",
          "wavelength stays the same",
        ],
        1,
      ),
      "Frequency stays the same but wavelength decreases",
      [
        "Frequency is set by the source; v = fλ so lower v gives lower λ.",
        "Behaviour at medium boundaries.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Interference, diffraction grating, polarisation, spectra             */
/* ------------------------------------------------------------------ */

const lightPhenomenaDeep = makeConcept({
  slug: "interference-diffraction-polarisation-spectra",
  title: "Interference, diffraction grating, polarisation and spectra",
  summary:
    "Explain interference conditions, use the diffraction grating equation, describe polarisation and identify types of spectra.",
  lesson: {
    objectives: [
      "State the conditions for observable interference",
      "Apply d sinθ = nλ for a diffraction grating",
      "Explain polarisation and the use of Polaroids",
      "Distinguish continuous, emission and absorption spectra",
    ],
    explanation: [
      "Interference requires coherent sources (constant phase relationship) and overlapping waves of similar amplitude. Where crest meets crest (path difference = nλ) a bright fringe forms; where crest meets trough (path difference = (n+½)λ) a dark fringe forms. In Young's double-slit experiment the fringe spacing is uniform.",
      "A diffraction grating has many equally spaced lines per unit length, giving a small slit spacing d = 1/N (N = lines per metre). The grating equation d sinθ = nλ gives the angle θ of the nth order maximum. Higher orders spread further; only orders with |sinθ| ≤ 1 exist.",
      "Polarisation is the restriction of transverse wave oscillations to one plane. Light is transverse, so it can be polarised — a Polaroid transmits only the component of oscillation in its transmission axis. Two Polaroids crossed at 90° transmit no light; at 45° each, half the intensity passes.",
      "Spectra: a continuous spectrum (all wavelengths) comes from hot dense objects like the Sun's photosphere; emission line spectra come from hot low-pressure gases (bright lines on dark background); absorption line spectra occur when continuous light passes through a cooler gas, producing dark lines at characteristic wavelengths — this is how stellar composition is determined.",
    ],
    keyFacts: [
      {
        title: "Interference condition",
        statement:
          "Bright fringe: path difference = nλ; dark: (n + ½)λ; sources must be coherent.",
      },
      {
        title: "Grating equation",
        statement: "d sinθ = nλ, where d = 1/N for N lines per metre.",
      },
      {
        title: "Polarisation",
        statement:
          "Restriction of oscillation to one plane; Polaroids transmit one component.",
      },
      {
        title: "Spectra types",
        statement:
          "Continuous (hot solid/liquid), emission (hot gas), absorption (cool gas in continuous light).",
      },
      {
        title: "Applications",
        statement: "CD/DVD gratings, sunglasses, spectrum analysis of stars.",
      },
    ],
    workedExample: {
      problem:
        "A diffraction grating has 500 lines per mm. Light of wavelength 600 nm is incident normally. Find sinθ for the first order.",
      steps: [
        "d = 1/(500 × 10³) = 2 × 10⁻⁶ m; n = 1; λ = 6 × 10⁻⁷ m.",
        "sinθ = nλ/d = (1 × 6 × 10⁻⁷)/(2 × 10⁻⁶) = 0.3.",
      ],
      answer: "sinθ = 0.3 (θ ≈ 17.5°).",
    },
    commonMistakes: [
      "Using lines per mm without converting to lines per metre",
      "Thinking interference needs two separate sources only — one wave can interfere with itself",
      "Forgetting light is transverse — only transverse waves polarise",
      "Confusing emission (bright lines) with absorption (dark lines) spectra",
    ],
    realLifeLink:
      "CDs and DVDs act as reflection gratings producing rainbow colours; Polaroid sunglasses cut glare; spectroscopes reveal the elements present in stars.",
  },
  principles: [
    {
      kind: "law",
      title: "Grating equation",
      statement: "d sinθ = nλ for maxima from a diffraction grating.",
    },
    {
      kind: "principle",
      title: "Coherence and interference",
      statement:
        "Observable interference requires coherent sources with a constant phase relationship.",
    },
    {
      kind: "property",
      title: "Polarisation",
      statement:
        "Only transverse waves can be polarised; light polarisation demonstrates its transverse nature.",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-light-01",
      "foundation",
      "For two coherent sources, a bright fringe occurs where the path difference is:",
      mcq(["λ/4", "nλ", "(n+½)λ", "λ/2 only"], 1),
      "nλ (a whole number of wavelengths)",
      [
        "Crest meets crest — constructive interference.",
        "Interference condition.",
      ],
    ),
    q1(
      "kcphys3-b-light-02",
      "foundation",
      "A dark fringe in double-slit interference occurs where the path difference is:",
      mcq(["nλ", "(n + ½)λ", "2λ", "zero"], 1),
      "(n + ½)λ",
      [
        "Crest meets trough — destructive interference.",
        "Dark fringe condition.",
      ],
    ),
    q1(
      "kcphys3-b-light-03",
      "foundation",
      "Coherent sources are sources that have:",
      mcq(
        [
          "the same frequency and constant phase relationship",
          "the same amplitude only",
          "different wavelengths",
          "no fixed phase",
        ],
        0,
      ),
      "The same frequency and a constant phase relationship",
      [
        "Coherence is essential for stable interference fringes.",
        "Define coherence.",
      ],
    ),
    q1(
      "kcphys3-b-light-04",
      "foundation",
      "The spacing d between adjacent lines of a diffraction grating is:",
      mcq(["N", "1/N", "N²", "N/2"], 1),
      "1/N",
      ["N = lines per unit length → spacing d = 1/N.", "Grating spacing."],
    ),
    q1(
      "kcphys3-b-light-05",
      "foundation",
      "Polarisation is possible only for:",
      mcq(
        ["longitudinal waves", "transverse waves", "sound waves", "all waves"],
        1,
      ),
      "Transverse waves",
      [
        "Oscillation must be restricted to a plane — only transverse waves can do this.",
        "Which waves polarise.",
      ],
    ),
    q1(
      "kcphys3-b-light-06",
      "foundation",
      "Two Polaroids with transmission axes crossed at 90° will:",
      mcq(
        [
          "transmit half the light",
          "transmit all light",
          "transmit no light",
          "reflect all light",
        ],
        2,
      ),
      "Transmit no light",
      ["Crossed polarizers are completely opaque.", "Polaroid behaviour."],
    ),
    q1(
      "kcphys3-b-light-07",
      "foundation",
      "A continuous spectrum is produced by:",
      mcq(
        [
          "a hot low-pressure gas",
          "a hot solid, liquid or dense gas",
          "a cool gas",
          "a discharge tube at low voltage",
        ],
        1,
      ),
      "A hot solid, liquid or dense gas",
      [
        "All wavelengths emitted continuously — like the Sun's photosphere.",
        "Continuous spectrum source.",
      ],
    ),
    q1(
      "kcphys3-b-light-08",
      "foundation",
      "An absorption spectrum consists of:",
      mcq(
        [
          "bright lines on a dark background",
          "dark lines on a continuous spectrum",
          "a uniform rainbow",
          "only infrared lines",
        ],
        1,
      ),
      "Dark lines on a continuous spectrum",
      [
        "Cool gas absorbs its characteristic wavelengths from continuous light.",
        "Absorption spectrum.",
      ],
    ),
    q1(
      "kcphys3-b-light-09",
      "foundation",
      "The grating equation for the position of maxima is:",
      mcq(["d sinθ = nλ", "d cosθ = nλ", "n sinθ = dλ", "d = nλ sinθ"], 0),
      "d sinθ = nλ",
      [
        "d = slit spacing, θ = diffraction angle, n = order.",
        "State the grating equation.",
      ],
    ),
    q1(
      "kcphys3-b-light-10",
      "standard",
      "A grating has 400 lines per mm. Light of wavelength 500 nm falls normally on it. For first order, sinθ equals:",
      num(0.2),
      "sinθ = 0.2",
      [
        "d = 1/(400 × 10³) = 2.5 × 10⁻⁶ m; sinθ = (1 × 5 × 10⁻⁷)/(2.5 × 10⁻⁶) = 0.2.",
        "Apply d sinθ = nλ.",
      ],
    ),
    q1(
      "kcphys3-b-light-11",
      "standard",
      "In Young's double-slit experiment, increasing the slit separation while keeping wavelength constant will:",
      mcq(
        [
          "increase fringe spacing",
          "decrease fringe spacing",
          "have no effect",
          "produce no fringes",
        ],
        1,
      ),
      "Decrease fringe spacing",
      [
        "Fringe spacing ∝ λL/d — larger d gives closer fringes.",
        "Effect of slit separation.",
      ],
    ),
    q1(
      "kcphys3-b-light-12",
      "standard",
      "Using light of longer wavelength in a double-slit experiment will:",
      mcq(
        [
          "decrease fringe spacing",
          "increase fringe spacing",
          "leave fringes unchanged",
          "destroy coherence",
        ],
        1,
      ),
      "Increase fringe spacing",
      ["Fringe spacing proportional to wavelength.", "Effect of wavelength."],
    ),
    q1(
      "kcphys3-b-light-13",
      "standard",
      "A Polaroid is placed in front of unpolarised light. The transmitted intensity is:",
      mcq(
        [
          "unchanged",
          "half the incident intensity",
          "quarter of the incident intensity",
          "zero",
        ],
        1,
      ),
      "Half the incident intensity",
      [
        "A single polarizer transmits the component along its axis — half the unpolarised intensity.",
        "Malus-type result.",
      ],
    ),
    q1(
      "kcphys3-b-light-14",
      "standard",
      "Two Polaroids are crossed at 45° to each other. The fraction of unpolarised light transmitted is approximately:",
      mcq(["1", "1/2", "1/4", "0"], 2),
      "1/4",
      [
        "First polarizer halves intensity; second at 45° transmits cos²45° = 1/2 → total 1/4.",
        "Two-polarizer intensity.",
      ],
    ),
    q1(
      "kcphys3-b-light-15",
      "standard",
      "The first-order maximum from a grating occurs at a larger angle for:",
      mcq(
        [
          "shorter wavelength light",
          "longer wavelength light",
          "all wavelengths equally",
          "infrared only",
        ],
        1,
      ),
      "Longer wavelength light",
      [
        "sinθ = nλ/d — larger λ gives larger θ.",
        "Wavelength and diffraction angle.",
      ],
    ),
    q1(
      "kcphys3-b-light-16",
      "standard",
      "A hot hydrogen gas at low pressure emits a spectrum consisting of:",
      mcq(
        [
          "continuous rainbow",
          "bright emission lines on dark background",
          "dark lines on continuous spectrum",
          "infrared only",
        ],
        1,
      ),
      "Bright emission lines on a dark background",
      [
        "Each element emits at its characteristic wavelengths.",
        "Emission spectrum.",
      ],
    ),
    q1(
      "kcphys3-b-light-17",
      "standard",
      "Astronomers determine the composition of stars by analysing:",
      mcq(
        [
          "the star's colour only",
          "absorption lines in the star's spectrum",
          "the star's temperature only",
          "the brightness of the star",
        ],
        1,
      ),
      "Absorption lines in the star's spectrum",
      [
        "Cool atmospheric gases absorb characteristic wavelengths.",
        "Stellar spectroscopy.",
      ],
    ),
    q1(
      "kcphys3-b-light-18",
      "standard",
      "Light reflected from a non-metallic surface becomes partially polarised because:",
      mcq(
        [
          "it is absorbed",
          "reflection favours the component parallel to the surface",
          "the surface emits light",
          "diffraction polarises it",
        ],
        1,
      ),
      "Reflection favours the component parallel to the surface",
      [
        "This is why Polaroid sunglasses reduce glare.",
        "Polarisation by reflection.",
      ],
    ),
    q1(
      "kcphys3-b-light-19",
      "standard",
      "The condition for two sources to produce observable interference fringes is that they must be:",
      mcq(
        [
          "very far apart",
          "coherent",
          "of different frequencies",
          "incoherent",
        ],
        1,
      ),
      "Coherent",
      [
        "Constant phase relationship needed for stable fringes.",
        "Coherence requirement.",
      ],
    ),
    bq({
      key: "kcphys3-b-light-20",
      difficulty: "advanced",
      prompt:
        "A diffraction grating has 600 lines per mm. Monochromatic light of wavelength 600 nm is incident normally. (a) Calculate the slit spacing d. (b) Calculate sinθ for the second order maximum. (c) State whether a third order exists.",
      answer: text(["sin(theta) = 0.72; third order does not exist"]),
      finalAnswer:
        "d = 1.67 × 10⁻⁶ m; sinθ₂ = 0.72; third order does not exist (sinθ = 1.08 > 1)",
      steps: [
        [
          "d = 1/(600 × 10³) = 1.667 × 10⁻⁶ m.",
          "Spacing from line density.",
          "M1",
        ],
        [
          "sinθ₂ = 2λ/d = (2 × 6 × 10⁻⁷)/(1.667 × 10⁻⁶) = 0.72.",
          "Grating equation for n = 2.",
          "M1",
        ],
        [
          "For n = 3: sinθ = 3λ/d = 1.8 × 10⁻⁶/1.667 × 10⁻⁶ = 1.08 > 1, so no third order exists.",
          "Test whether sinθ ≤ 1.",
          "A1",
        ],
      ],
      notes: ["A diffraction order exists only if sinθ ≤ 1."],
    }),
    q1(
      "kcphys3-b-light-21",
      "advanced",
      "The angular separation between first-order maxima of two wavelengths λ1 < λ2 from a grating is greater for the:",
      mcq(
        ["shorter wavelength", "longer wavelength", "both equal", "neither"],
        1,
      ),
      "Longer wavelength",
      ["sinθ = nλ/d — θ increases with λ.", "Grating dispersion."],
    ),
    q1(
      "kcphys3-b-light-22",
      "advanced",
      "In a double-slit experiment using white light, the central fringe is white because:",
      mcq(
        [
          "all wavelengths are absorbed",
          "all wavelengths constructively interfere at zero path difference",
          "red light is blocked",
          "the slits act as a grating",
        ],
        1,
      ),
      "All wavelengths interfere constructively at zero path difference",
      [
        "At the centre path difference = 0 for every λ → white central maximum; coloured fringes on either side.",
        "White light interference.",
      ],
    ),
    q1(
      "kcphys3-b-light-23",
      "advanced",
      "Brewster's angle is the angle of incidence at which reflected light becomes:",
      mcq(
        [
          "completely polarised",
          "completely absorbed",
          "infracted to 90°",
          "diffraction-limited",
        ],
        0,
      ),
      "Completely polarised",
      [
        "At Brewster's angle the reflected ray contains only the parallel-polarised component.",
        "Polarisation by reflection.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Photoelectric effect and wave-particle duality                       */
/* ------------------------------------------------------------------ */

const photoelectricDuality = makeConcept({
  slug: "photoelectric-duality",
  title: "Photoelectric effect and wave-particle duality",
  summary:
    "Explain Einstein's photoelectric equation, evidence for photons, and de Broglie's wave-particle duality.",
  lesson: {
    objectives: [
      "State Einstein's photoelectric equation and define work function",
      "Explain the evidence that light consists of photons",
      "Describe the photoelectric threshold frequency and stopping potential",
      "State de Broglie's hypothesis and its experimental confirmation",
    ],
    explanation: [
      "The photoelectric effect is the emission of electrons from a metal surface when light of sufficiently high frequency shines on it. Einstein explained it by proposing light consists of photons of energy E = hf. The maximum kinetic energy of emitted electrons is KE_max = hf − φ, where φ is the work function — the minimum energy needed to free an electron.",
      "Key evidence: emission depends on frequency, not intensity — below the threshold frequency no electrons are emitted however intense the light; above it, even very weak light ejects electrons immediately. Increasing intensity increases the number of photoelectrons, not their maximum energy. This cannot be explained by wave theory.",
      "The stopping potential V_s is the reverse p.d. that just stops the fastest photoelectrons: eV_s = KE_max. The threshold frequency f0 = φ/h is the minimum frequency for emission. Metals have characteristic work functions — sodium has a low work function (~2.3 eV) and is used in photocells.",
      "De Broglie proposed that all moving particles have an associated wavelength λ = h/mv — matter waves. This was confirmed when electrons diffracted from crystal lattices (Davisson–Germer experiment) and powers electron microscopes, which have much shorter wavelengths than light and hence far better resolution.",
    ],
    keyFacts: [
      {
        title: "Photon energy",
        statement: "E = hf — light energy is quantised into photons.",
      },
      {
        title: "Photoelectric equation",
        statement: "KE_max = hf − φ = hf − hf0.",
      },
      {
        title: "Stopping potential",
        statement:
          "eV_s = KE_max — retarding p.d. that stops the fastest electrons.",
      },
      {
        title: "Threshold frequency",
        statement: "f0 = φ/h — minimum frequency for photoemission.",
      },
      {
        title: "de Broglie wavelength",
        statement: "λ = h/mv — all moving particles have wave properties.",
      },
    ],
    workedExample: {
      problem:
        "Light of frequency 7 × 10¹⁴ Hz falls on a metal with work function 3 × 10⁻¹⁹ J. h = 6.6 × 10⁻³⁴ J s. Find the maximum kinetic energy of emitted electrons.",
      steps: [
        "Photon energy E = hf = 6.6 × 10⁻³⁴ × 7 × 10¹⁴ = 4.62 × 10⁻¹⁹ J.",
        "KE_max = hf − φ = 4.62 × 10⁻¹⁹ − 3 × 10⁻¹⁹ = 1.62 × 10⁻¹⁹ J.",
      ],
      answer: "KE_max ≈ 1.6 × 10⁻¹⁹ J.",
    },
    commonMistakes: [
      "Thinking more intense light gives more energetic electrons — intensity affects number, frequency affects energy",
      "Forgetting emission stops below the threshold frequency regardless of intensity",
      "Confusing work function φ with the photon energy hf",
      "Thinking only light has wave properties — de Broglie applied it to matter",
    ],
    realLifeLink:
      "Solar cells and photoelectric cells in automatic doors and light meters use the photoelectric effect; electron microscopes exploit the short de Broglie wavelength of electrons.",
  },
  principles: [
    {
      kind: "formula",
      title: "Photoelectric equation",
      statement:
        "KE_max = hf − φ, where φ = work function = hf0; eV_s = KE_max.",
    },
    {
      kind: "principle",
      title: "Wave-particle duality",
      statement:
        "Light behaves as waves in interference/diffraction and as particles (photons) in the photoelectric effect; all matter has wave properties λ = h/mv.",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-photo-01",
      "foundation",
      "The photoelectric effect is:",
      text([
        "emission of electrons from a metal surface when light shines on it",
        "production of light from electricity",
        "heating of metal by current",
      ]),
      "Emission of electrons from a metal surface when suitable light shines on it",
      [
        "Photoemission requires light above the threshold frequency.",
        "Define the effect.",
      ],
    ),
    q1(
      "kcphys3-b-photo-02",
      "foundation",
      "Einstein explained the photoelectric effect by proposing that light consists of:",
      mcq(
        [
          "waves only",
          "photons — discrete packets of energy",
          "electrons",
          "protons",
        ],
        1,
      ),
      "Photons — discrete quanta of energy",
      ["Each photon carries energy hf.", "Particle nature of light."],
    ),
    q1(
      "kcphys3-b-photo-03",
      "foundation",
      "The energy of a photon is given by:",
      mcq(["E = mc²", "E = hf", "E = mv²/2", "E = qV"], 1),
      "E = hf",
      ["Photon energy proportional to frequency.", "Photon energy formula."],
    ),
    q1(
      "kcphys3-b-photo-04",
      "foundation",
      "The work function of a metal is:",
      text([
        "the energy needed to melt the metal",
        "the minimum energy needed to free an electron from the surface",
        "the maximum photon energy",
      ]),
      "Minimum energy needed to liberate an electron from the metal surface",
      ["φ = hf0 for the threshold frequency.", "Define work function."],
    ),
    q1(
      "kcphys3-b-photo-05",
      "foundation",
      "The threshold frequency of a photoelectric surface is:",
      mcq(
        [
          "the highest frequency that works",
          "the minimum frequency needed to emit electrons",
          "the frequency of visible light",
          "any frequency",
        ],
        1,
      ),
      "The minimum frequency needed to emit photoelectrons",
      [
        "Below f0 no emission however intense the light.",
        "Threshold frequency.",
      ],
    ),
    q1(
      "kcphys3-b-photo-06",
      "foundation",
      "Increasing the intensity of light above the threshold frequency:",
      mcq(
        [
          "increases electron energy",
          "increases the number of photoelectrons",
          "stops emission",
          "changes the colour",
        ],
        1,
      ),
      "Increases the number of photoelectrons",
      [
        "More photons → more electrons; each keeps same max KE.",
        "Intensity vs frequency.",
      ],
    ),
    q1(
      "kcphys3-b-photo-07",
      "foundation",
      "The stopping potential is the p.d. that:",
      mcq(
        [
          "starts the photocurrent",
          "just stops the fastest photoelectrons",
          "heats the cathode",
          "doubles the frequency",
        ],
        1,
      ),
      "Just stops the fastest photoelectrons",
      ["eV_s = KE_max.", "Define stopping potential."],
    ),
    q1(
      "kcphys3-b-photo-08",
      "foundation",
      "De Broglie's hypothesis states that moving particles have:",
      mcq(
        [
          "electric charge",
          "an associated wavelength",
          "magnetic poles",
          "rest mass only",
        ],
        1,
      ),
      "An associated wavelength λ = h/mv",
      ["Matter waves — duality of matter.", "de Broglie hypothesis."],
    ),
    q1(
      "kcphys3-b-photo-09",
      "foundation",
      "The de Broglie wavelength of a particle is:",
      mcq(["λ = mv/h", "λ = h/mv", "λ = mc²", "λ = hf"], 1),
      "λ = h/mv",
      ["h = Planck's constant, m = mass, v = speed.", "de Broglie formula."],
    ),
    q1(
      "kcphys3-b-photo-10",
      "standard",
      "The work function of a metal is 2.0 eV. The threshold frequency is approximately (h = 4.14 × 10⁻¹⁵ eV s):",
      num(4.83e14, "Hz", 0.01e14),
      "f0 ≈ 4.83 × 10¹⁴ Hz",
      [
        "f0 = φ/h = 2.0/(4.14 × 10⁻¹⁵) = 4.83 × 10¹⁴ Hz.",
        "Threshold frequency formula.",
      ],
    ),
    q1(
      "kcphys3-b-photo-11",
      "standard",
      "Light of photon energy 3.0 eV falls on a metal with work function 2.0 eV. The maximum kinetic energy of photoelectrons is:",
      num(1, "eV"),
      "KE_max = 1.0 eV",
      ["KE_max = hf − φ = 3.0 − 2.0 = 1.0 eV.", "Photoelectric equation."],
    ),
    q1(
      "kcphys3-b-photo-12",
      "standard",
      "For the photoelectrons in question 11, the stopping potential is:",
      num(1, "V"),
      "V_s = 1.0 V",
      [
        "eV_s = KE_max → V_s = 1.0 V for 1 eV electrons.",
        "Stopping potential relation.",
      ],
    ),
    q1(
      "kcphys3-b-photo-13",
      "standard",
      "Light below the threshold frequency of a metal, no matter how intense, will:",
      mcq(
        [
          "emit electrons slowly",
          "emit no electrons at all",
          "emit electrons with low energy",
          "charge the metal positive",
        ],
        1,
      ),
      "Emit no electrons at all",
      [
        "Each photon must have at least the work function energy.",
        "Threshold frequency significance.",
      ],
    ),
    q1(
      "kcphys3-b-photo-14",
      "standard",
      "Two metals A and B have work functions 2 eV and 4 eV. Light of photon energy 3 eV will cause photoemission from:",
      mcq(["both", "metal A only", "metal B only", "neither"], 1),
      "Metal A only",
      [
        "Photon energy 3 eV exceeds φ_A = 2 eV but not φ_B = 4 eV.",
        "Compare hf with work function.",
      ],
    ),
    q1(
      "kcphys3-b-photo-15",
      "standard",
      "The de Broglie wavelength of an electron is much larger than that of a bullet of the same speed because:",
      mcq(
        [
          "electrons are faster",
          "Planck's constant is large compared with everyday masses",
          "electrons have no mass",
          "bullets do not move",
        ],
        1,
      ),
      "h is large relative to everyday masses — λ = h/mv is significant only for tiny masses",
      [
        "Wave nature is observable only for microscopic particles.",
        "Why matter waves matter.",
      ],
    ),
    q1(
      "kcphys3-b-photo-16",
      "standard",
      "Electron diffraction from crystal lattices (Davisson–Germer) confirmed:",
      mcq(
        [
          "light is a wave",
          "electrons have wave properties",
          "atoms are indivisible",
          "protons are positive",
        ],
        1,
      ),
      "Electrons have wave properties",
      [
        "Diffraction is a wave phenomenon.",
        "Experimental confirmation of de Broglie.",
      ],
    ),
    q1(
      "kcphys3-b-photo-17",
      "standard",
      "An electron microscope has better resolution than a light microscope mainly because:",
      mcq(
        [
          "electrons are cheaper",
          "electrons have much shorter de Broglie wavelengths than light",
          "it uses no lenses",
          "electrons travel faster than light",
        ],
        1,
      ),
      "Electrons have much shorter wavelengths than visible light",
      [
        "λ = h/mv — electron mass gives tiny λ → high resolution.",
        "Application of de Broglie.",
      ],
    ),
    q1(
      "kcphys3-b-photo-18",
      "standard",
      "Which statement best summarises wave-particle duality?",
      text([
        "light is only a wave",
        "light behaves as a wave in some experiments and as particles in others; all matter has wave properties",
        "all particles are waves only",
      ]),
      "Light shows wave behaviour in interference/diffraction and particle behaviour in the photoelectric effect; matter has wave properties",
      ["Duality applies to both light and matter.", "State the concept."],
    ),
    q1(
      "kcphys3-b-photo-19",
      "standard",
      "A photocell works by:",
      mcq(
        [
          "heating a filament",
          "emitting photoelectrons when light falls on a cathode",
          "amplifying current magnetically",
          "storing charge in a capacitor",
        ],
        1,
      ),
      "Emitting photoelectrons from a cathode when light falls on it",
      [
        "Photoelectric current varies with light intensity.",
        "Photocell principle.",
      ],
    ),
    bq({
      key: "kcphys3-b-photo-20",
      difficulty: "advanced",
      prompt:
        "Ultraviolet light of wavelength 300 nm falls on a metal surface. The work function is 4.0 × 10⁻¹⁹ J. h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s. (a) Calculate the photon energy. (b) Determine whether photoelectrons are emitted. (c) Find the maximum kinetic energy if emitted.",
      answer: num(2.63e-19, "J", 0.01e-19),
      finalAnswer: "E = 6.63 × 10⁻¹⁹ J; yes emitted; KE_max = 2.63 × 10⁻¹⁹ J",
      steps: [
        [
          "E = hc/λ = (6.63 × 10⁻³⁴ × 3 × 10⁸)/(3 × 10⁻⁷) = 6.63 × 10⁻¹⁹ J.",
          "Photon energy from wavelength.",
          "M1",
        ],
        [
          "E > φ (6.63 × 10⁻¹⁹ > 4.0 × 10⁻¹⁹) → photoelectrons emitted.",
          "Compare photon energy with work function.",
          "M1",
        ],
        [
          "KE_max = E − φ = 6.63 × 10⁻¹⁹ − 4.0 × 10⁻¹⁹ = 2.63 × 10⁻¹⁹ J.",
          "Photoelectric equation.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-b-photo-21",
      "advanced",
      "The stopping potential for a photocathode is 2.0 V. The maximum kinetic energy of the photoelectrons is:",
      num(2, "eV"),
      "KE_max = 2.0 eV",
      [
        "eV_s = KE → 1 e × 2 V = 2 eV.",
        "Convert stopping potential to energy.",
      ],
    ),
    q1(
      "kcphys3-b-photo-22",
      "advanced",
      "If the frequency of incident light is doubled while the metal stays the same, the maximum kinetic energy of photoelectrons:",
      mcq(
        [
          "doubles",
          "increases but not necessarily doubles",
          "stays the same",
          "becomes zero",
        ],
        1,
      ),
      "Increases but not necessarily doubles",
      [
        "KE = hf − φ — the work function is subtracted, so KE does not simply double.",
        "Non-linear KE–frequency relation.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Nuclear physics, radioactivity, fission and fusion                   */
/* ------------------------------------------------------------------ */

const nuclearPhysics = makeConcept({
  slug: "nuclear-physics-radioactivity",
  title: "Radioactivity, half-life, fission and fusion",
  summary:
    "Describe alpha, beta and gamma radiation, apply the half-life concept, and explain nuclear fission and fusion.",
  lesson: {
    objectives: [
      "Compare alpha, beta and gamma radiations",
      "Define half-life and apply it to decay calculations",
      "Describe nuclear fission and its use in reactors",
      "Explain nuclear fusion in stars and its requirements",
    ],
    explanation: [
      "Radioactivity is the spontaneous disintegration of unstable nuclei. Alpha particles (⁴₂He) are doubly charged helium nuclei — strongly ionising but poorly penetrating (stopped by paper or skin). Beta particles are fast electrons (⁰₋₁e) — moderately ionising, stopped by a few mm of aluminium. Gamma rays are high-energy electromagnetic waves — weakly ionising but highly penetrating, needing thick lead or concrete to stop.",
      "Half-life T½ is the time for half the undecayed nuclei (or activity) to decay. After n half-lives, remaining fraction = (1/2)ⁿ. Activity A = λN where λ is the decay constant; measured in becquerels (decays per second). Uses include carbon-14 dating (T½ ≈ 5730 years) and medical tracers.",
      "Nuclear fission is the splitting of a heavy nucleus such as ²³⁵U by a neutron into two lighter fragments plus 2–3 neutrons and about 200 MeV of energy. A chain reaction occurs when each fission's neutrons cause further fissions. In reactors, a moderator slows neutrons, control rods absorb excess neutrons, and a coolant removes heat to raise steam for turbines.",
      "Nuclear fusion joins light nuclei (e.g. hydrogen isotopes) into heavier ones, releasing even more energy per nucleon — it powers the Sun and stars. Fusion requires extremely high temperature and pressure to overcome electrostatic repulsion; it is not yet sustainable on Earth outside research reactors like ITER.",
    ],
    keyFacts: [
      {
        title: "Alpha radiation",
        statement:
          "⁴₂He nucleus; strong ioniser; stopped by paper/skin; +2 charge.",
      },
      {
        title: "Beta radiation",
        statement:
          "Fast electron; moderate ioniser; stopped by thin aluminium; −1 charge.",
      },
      {
        title: "Gamma radiation",
        statement:
          "High-energy EM wave; weak ioniser; needs thick lead/concrete.",
      },
      {
        title: "Half-life",
        statement: "Time for activity/nuclei to halve; N = N0(1/2)^(t/T½).",
      },
      {
        title: "Fission vs fusion",
        statement:
          "Fission splits heavy nuclei (~200 MeV); fusion joins light nuclei — powers stars.",
      },
    ],
    workedExample: {
      problem:
        "A sample has an initial activity of 800 Bq. Its half-life is 5 days. Find the activity after 15 days.",
      steps: [
        "15 days = 3 half-lives; fraction remaining = (1/2)³ = 1/8.",
        "A = 800/8 = 100 Bq.",
      ],
      answer: "A = 100 Bq.",
    },
    commonMistakes: [
      "Confusing half-life with the time for complete decay — some always remains",
      "Thinking beta particles are protons — they are electrons",
      "Forgetting that alpha loses 2 protons and 2 neutrons from the nucleus",
      "Thinking fission produces energy because mass is created — mass is converted to energy",
    ],
    realLifeLink:
      "Kenya's nuclear medicine uses gamma emitters like cobalt-60 for cancer radiotherapy and iodine-131 for thyroid treatment; carbon dating traces archaeological finds.",
  },
  principles: [
    {
      kind: "law",
      title: "Radioactive decay",
      statement: "N = N0(1/2)^(t/T½); activity A = λN, halving each half-life.",
    },
    {
      kind: "definition",
      title: "Half-life",
      statement:
        "The time taken for half the undecayed nuclei (or the activity) of a radioactive sample to decay.",
    },
    {
      kind: "principle",
      title: "Mass–energy equivalence",
      statement:
        "In fission and fusion the mass defect is converted to energy, E = mc².",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-nuclear-01",
      "foundation",
      "Radioactivity is the process of:",
      text([
        "heating a nucleus",
        "spontaneous disintegration of unstable nuclei",
        "ionising air molecules",
      ]),
      "Spontaneous disintegration of unstable atomic nuclei",
      [
        "Unstable nuclei emit radiation to become stable.",
        "Define radioactivity.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-02",
      "foundation",
      "An alpha particle is:",
      mcq(
        [
          "a fast electron",
          "a helium nucleus (2 protons + 2 neutrons)",
          "a photon",
          "a neutron",
        ],
        1,
      ),
      "A helium nucleus — 2 protons and 2 neutrons",
      ["Symbol ⁴₂He.", "Alpha particle identity."],
    ),
    q1(
      "kcphys3-b-nuclear-03",
      "foundation",
      "Which radiation is the most penetrating?",
      mcq(["alpha", "beta", "gamma", "all equal"], 2),
      "Gamma",
      [
        "Gamma needs thick lead or concrete; alpha is stopped by paper.",
        "Penetrating power order.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-04",
      "foundation",
      "Which radiation is the most strongly ionising?",
      mcq(["gamma", "beta", "alpha", "none ionise"], 2),
      "Alpha",
      [
        "Alpha's +2 charge and large mass give strong ionisation.",
        "Ionising power order.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-05",
      "foundation",
      "A beta particle is:",
      mcq(["a proton", "a fast electron", "a helium nucleus", "a neutron"], 1),
      "A fast electron",
      ["Symbol ⁰₋₁e.", "Beta particle identity."],
    ),
    q1(
      "kcphys3-b-nuclear-06",
      "foundation",
      "Half-life is the time for:",
      text([
        "all nuclei to decay",
        "half the undecayed nuclei (or activity) to decay",
        "the activity to double",
      ]),
      "Half the undecayed nuclei or activity of a sample to decay",
      [
        "Exponential decay — each half-life halves the remainder.",
        "Define half-life.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-07",
      "foundation",
      "Nuclear fission is:",
      text([
        "joining two light nuclei",
        "splitting a heavy nucleus into lighter fragments",
        "ionising an atom",
      ]),
      "Splitting a heavy nucleus into lighter fragments",
      ["Triggered by neutron absorption in ²³⁵U.", "Define fission."],
    ),
    q1(
      "kcphys3-b-nuclear-08",
      "foundation",
      "Nuclear fusion is:",
      text([
        "splitting uranium",
        "joining light nuclei to form heavier ones",
        "losing electrons",
      ]),
      "Joining light nuclei to form a heavier nucleus",
      ["Powers the Sun; needs very high T and P.", "Define fusion."],
    ),
    q1(
      "kcphys3-b-nuclear-09",
      "foundation",
      "The unit of activity is the:",
      mcq(["joule", "becquerel", "gray", "curie only"], 1),
      "Becquerel",
      ["1 Bq = 1 decay per second.", "Activity unit."],
    ),
    q1(
      "kcphys3-b-nuclear-10",
      "standard",
      "A radioactive sample has an initial activity of 400 Bq and half-life 3 days. Its activity after 9 days is:",
      num(50, "Bq"),
      "A = 50 Bq",
      [
        "9 days = 3 half-lives → 400 × (1/2)³ = 400/8 = 50 Bq.",
        "Apply half-life decay.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-11",
      "standard",
      "A sample of mass 160 g has half-life 10 years. After 30 years the undecayed mass is:",
      num(20, "g"),
      "20 g",
      [
        "30 years = 3 half-lives → 160 × (1/2)³ = 160/8 = 20 g.",
        "Mass halves each half-life.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-12",
      "standard",
      "Carbon-14 has a half-life of about:",
      mcq(["5 730 years", "12.5 years", "573 years", "1 million years"], 0),
      "About 5 730 years",
      [
        "Used in radiocarbon dating of archaeological samples.",
        "C-14 half-life.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-13",
      "standard",
      "In a nuclear reactor, the moderator's function is to:",
      mcq(
        [
          "absorb neutrons",
          "slow down fast neutrons",
          "cool the reactor core directly",
          "enrich the uranium",
        ],
        1,
      ),
      "Slow down the fast neutrons",
      [
        "Slow neutrons are more likely to cause fission in ²³⁵U.",
        "Moderator role.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-14",
      "standard",
      "Control rods in a nuclear reactor are made of material that:",
      mcq(
        [
          "slows neutrons",
          "absorbs neutrons to control the reaction rate",
          "reflects neutrons",
          "generates heat directly",
        ],
        1,
      ),
      "Absorbs neutrons to control the reaction rate",
      [
        "Boron or cadmium rods regulate the chain reaction.",
        "Control rods function.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-15",
      "standard",
      "When ²³⁵U undergoes fission, approximately how much energy is released per nucleus?",
      mcq(["200 eV", "200 keV", "200 MeV", "200 GeV"], 2),
      "About 200 MeV",
      [
        "Fission releases ~200 MeV per nucleus — millions of times chemical energy.",
        "Fission energy.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-16",
      "standard",
      "A chain reaction in a fission reactor is sustained because:",
      mcq(
        [
          "each fission emits photons",
          "each fission releases neutrons that cause further fissions",
          "the moderator heats the fuel",
          "control rods emit neutrons",
        ],
        1,
      ),
      "Each fission releases neutrons that cause further fissions",
      [
        "Neutron multiplication maintains the reaction.",
        "Chain reaction mechanism.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-17",
      "standard",
      "Alpha decay of a nucleus causes the mass number to decrease by:",
      num(4),
      "4",
      ["Alpha = ⁴₂He → A − 4, Z − 2.", "Effect of alpha emission."],
    ),
    q1(
      "kcphys3-b-nuclear-18",
      "standard",
      "Beta decay (β⁻) of a nucleus causes the atomic number to:",
      mcq(
        ["decrease by 1", "increase by 1", "stay the same", "decrease by 2"],
        1,
      ),
      "Increase by 1",
      [
        "A neutron converts to a proton + electron: Z increases by 1, A unchanged.",
        "Beta decay effect.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-19",
      "standard",
      "The main reason fusion requires extremely high temperatures is to:",
      mcq(
        [
          "melt the nuclei",
          "overcome the electrostatic repulsion between positive nuclei",
          "create photons",
          "ionise the fuel",
        ],
        1,
      ),
      "Overcome the electrostatic repulsion between positive nuclei",
      [
        "Nuclei must get close enough for the strong force to bind them.",
        "Fusion conditions.",
      ],
    ),
    bq({
      key: "kcphys3-b-nuclear-20",
      difficulty: "advanced",
      prompt:
        "A radioactive isotope has a half-life of 8 days. A sample initially contains 6400 undecayed nuclei. (a) Find the number remaining after 24 days. (b) Find the fraction decayed after 24 days. (c) State what happens to the activity after each half-life.",
      answer: num(800),
      finalAnswer:
        "N = 800 nuclei; fraction decayed = 7/8; activity halves each half-life",
      steps: [
        [
          "24 days = 3 half-lives; N = 6400 × (1/2)³ = 6400/8 = 800.",
          "Apply N = N0(1/2)^(t/T½).",
          "M1",
        ],
        [
          "Fraction decayed = 1 − 1/8 = 7/8.",
          "Subtract remaining fraction.",
          "M1",
        ],
        [
          "Activity is proportional to undecayed nuclei, so it also halves each half-life.",
          "Activity ∝ N.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-b-nuclear-21",
      "advanced",
      "A nucleus ²³⁸U emits an alpha particle. The daughter nucleus is:",
      mcq(["²³⁴Th", "²³⁴U", "²³⁸Th", "²³⁴Pa"], 0),
      "²³⁴Th",
      [
        "A: 238 − 4 = 234; Z: 92 − 2 = 90 = thorium.",
        "Balance mass and atomic numbers.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-22",
      "advanced",
      "In the Sun, energy is produced mainly by:",
      mcq(
        [
          "fission of uranium",
          "fusion of hydrogen nuclei into helium",
          "radioactive decay of carbon",
          "chemical burning",
        ],
        1,
      ),
      "Fusion of hydrogen nuclei into helium",
      [
        "Proton–proton chain releases energy in the Sun's core.",
        "Solar energy source.",
      ],
    ),
    q1(
      "kcphys3-b-nuclear-23",
      "advanced",
      "A sample has activity 200 Bq. After two half-lives its activity will be:",
      num(50, "Bq"),
      "50 Bq",
      [
        "200 × (1/2)² = 200/4 = 50 Bq.",
        "Activity follows the same half-life law.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* X-rays and electronics: diodes, transistors, logic gates             */
/* ------------------------------------------------------------------ */

const xRaysElectronics = makeConcept({
  slug: "x-rays-electronics",
  title: "X-rays, diodes, transistors and logic gates",
  summary:
    "Describe X-ray production and uses, and explain semiconductor devices — diodes, transistors and basic logic gates.",
  lesson: {
    objectives: [
      "Describe how X-rays are produced and their properties and uses",
      "Explain the action of a p-n junction diode as a rectifier",
      "Describe transistor action as an amplifier and switch",
      "Give the truth tables of basic logic gates",
    ],
    explanation: [
      "X-rays are produced when fast electrons strike a tungsten target in an X-ray tube at high voltage (~10⁴–10⁵ V). They are high-frequency electromagnetic waves — more penetrating than light, able to ionise atoms and darken photographic film. Uses include medical imaging, detecting cracks in metal castings, airport security and crystallography (X-ray diffraction).",
      "A diode is a p-n junction semiconductor device that conducts current easily in one direction (forward bias) and almost not at all in reverse — it rectifies alternating current. A light-emitting diode (LED) emits light when forward biased.",
      "A transistor (NPN or PNP) has three terminals — emitter, base, collector. A small base current controls a much larger collector current, so transistors amplify signals or act as electronic switches — the basis of all modern electronics and integrated circuits.",
      "Logic gates process binary signals (1 = high/on, 0 = low/off). NOT inverts (output = opposite of input); AND outputs 1 only when all inputs are 1; OR outputs 1 when any input is 1; NAND and NOR are their inverses. Combinations of gates form all digital circuits.",
    ],
    keyFacts: [
      {
        title: "X-ray production",
        statement:
          "Fast electrons hit a tungsten target at high p.d.; X-rays are emitted.",
      },
      {
        title: "X-ray properties",
        statement:
          "High-energy EM waves; penetrating; ionise matter; expose photographic film.",
      },
      {
        title: "Diode",
        statement:
          "p-n junction; conducts one direction; used for rectification.",
      },
      {
        title: "Transistor",
        statement:
          "Small base current controls large collector current — amplifier or switch.",
      },
      {
        title: "Logic gates",
        statement: "NOT, AND, OR, NAND, NOR — process binary 0/1 signals.",
      },
    ],
    workedExample: {
      problem: "What is the output of an AND gate with inputs 1 and 0?",
      steps: [
        "AND outputs 1 only when ALL inputs are 1. Inputs 1 and 0 → output 0.",
      ],
      answer: "Output = 0.",
    },
    commonMistakes: [
      "Thinking diodes conduct equally in both directions — they are one-way",
      "Confusing transistor terminals — base current controls collector current",
      "Thinking X-rays are particles like alpha — they are electromagnetic waves",
      "Reversing AND and OR gate outputs",
    ],
    realLifeLink:
      "Every phone, computer and LED screen relies on transistors and logic gates; X-ray machines image broken bones; diodes in phone chargers convert a.c. to d.c.",
  },
  principles: [
    {
      kind: "definition",
      title: "Diode",
      statement:
        "A p-n junction device that allows current to flow in one direction only — used for rectification.",
    },
    {
      kind: "principle",
      title: "Transistor action",
      statement:
        "A small base current controls a much larger collector current, enabling amplification and switching.",
    },
    {
      kind: "convention",
      title: "Logic gates",
      statement:
        "Binary signals 1 (high) and 0 (low); AND needs all inputs 1, OR needs any input 1, NOT inverts.",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-xray-01",
      "foundation",
      "X-rays are produced when fast electrons strike:",
      mcq(
        ["a copper plate", "a tungsten target", "a glass screen", "a magnet"],
        1,
      ),
      "A tungsten target",
      [
        "High-voltage electrons decelerate at the target, emitting X-rays.",
        "X-ray production.",
      ],
    ),
    q1(
      "kcphys3-b-xray-02",
      "foundation",
      "X-rays are best described as:",
      mcq(
        [
          "charged particles",
          "high-frequency electromagnetic waves",
          "sound waves",
          "protons",
        ],
        1,
      ),
      "High-frequency electromagnetic waves",
      [
        "Same family as light but much higher frequency/energy.",
        "Nature of X-rays.",
      ],
    ),
    q1(
      "kcphys3-b-xray-03",
      "foundation",
      "Compared with visible light, X-rays are:",
      mcq(
        [
          "less penetrating",
          "more penetrating and more ionising",
          "identical",
          "slower",
        ],
        1,
      ),
      "More penetrating and more ionising",
      [
        "High photon energy lets X-rays pass through soft tissue but ionise atoms.",
        "X-ray properties.",
      ],
    ),
    q1(
      "kcphys3-b-xray-04",
      "foundation",
      "One use of X-rays in medicine is:",
      mcq(
        [
          "hearing tests",
          "imaging bones and detecting fractures",
          "blood transfusion",
          "vaccination",
        ],
        1,
      ),
      "Imaging bones and detecting fractures",
      ["Bones absorb X-rays strongly → white shadows on film.", "Medical use."],
    ),
    q1(
      "kcphys3-b-xray-05",
      "foundation",
      "X-ray diffraction is used to determine:",
      mcq(["temperature", "crystal structure", "loudness", "colour"], 1),
      "Crystal structure",
      [
        "Diffraction patterns reveal atomic arrangement — Bragg's law.",
        "X-ray crystallography.",
      ],
    ),
    q1(
      "kcphys3-b-xray-06",
      "foundation",
      "A diode is made from a:",
      mcq(
        ["p-n junction", "metal-insulator", "two magnets", "copper wire coil"],
        0,
      ),
      "p-n junction semiconductor",
      ["The junction allows current one way only.", "Diode structure."],
    ),
    q1(
      "kcphys3-b-xray-07",
      "foundation",
      "A diode connected in a circuit will:",
      mcq(
        [
          "conduct in both directions equally",
          "conduct easily in one direction only",
          "store charge",
          "amplify current",
        ],
        1,
      ),
      "Conduct easily in one direction only",
      ["Forward bias conducts; reverse bias blocks.", "Diode action."],
    ),
    q1(
      "kcphys3-b-xray-08",
      "foundation",
      "The main use of a diode in a power supply is:",
      mcq(
        [
          "amplification",
          "rectification of a.c. to d.c.",
          "switching off circuits",
          "storing energy",
        ],
        1,
      ),
      "Rectification — converting a.c. to d.c.",
      ["Diodes allow current only in one direction.", "Rectifier function."],
    ),
    q1(
      "kcphys3-b-xray-09",
      "foundation",
      "A transistor has three terminals called:",
      text([
        "emitter, base, collector",
        "anode, cathode, gate",
        "positive, negative, neutral",
      ]),
      "Emitter, base and collector",
      ["Base current controls collector current.", "Transistor terminals."],
    ),
    q1(
      "kcphys3-b-xray-10",
      "standard",
      "An AND gate gives output 1 only when:",
      mcq(
        [
          "any input is 1",
          "all inputs are 1",
          "any input is 0",
          "inputs are equal",
        ],
        1,
      ),
      "All inputs are 1",
      ["AND = logical multiplication.", "AND gate truth table."],
    ),
    q1(
      "kcphys3-b-xray-11",
      "standard",
      "An OR gate gives output 1 when:",
      mcq(
        [
          "all inputs are 1",
          "at least one input is 1",
          "all inputs are 0",
          "inputs are different",
        ],
        1,
      ),
      "At least one input is 1",
      ["OR = logical addition.", "OR gate truth table."],
    ),
    q1(
      "kcphys3-b-xray-12",
      "standard",
      "A NOT gate with input 1 gives output:",
      num(0),
      "0",
      ["NOT inverts the input: 1 → 0.", "NOT gate truth table."],
    ),
    q1(
      "kcphys3-b-xray-13",
      "standard",
      "A NAND gate is:",
      mcq(
        [
          "an AND gate followed by a NOT gate",
          "an OR gate followed by a NOT gate",
          "a NOT gate only",
          "an amplifier",
        ],
        0,
      ),
      "An AND gate followed by a NOT gate",
      ["NAND = NOT-AND — universal gate.", "NAND definition."],
    ),
    q1(
      "kcphys3-b-xray-14",
      "standard",
      "A transistor amplifies a signal because:",
      mcq(
        [
          "it stores charge",
          "a small base current controls a much larger collector current",
          "it reflects electrons",
          "it has two p-n junctions only",
        ],
        1,
      ),
      "A small base current controls a much larger collector current",
      [
        "Current gain allows amplification and switching.",
        "Transistor action.",
      ],
    ),
    q1(
      "kcphys3-b-xray-15",
      "standard",
      "An LED emits light when it is:",
      mcq(["reverse biased", "forward biased", "unbiased", "earthed"], 1),
      "Forward biased",
      [
        "Forward current causes electron–hole recombination emitting light.",
        "LED operation.",
      ],
    ),
    q1(
      "kcphys3-b-xray-16",
      "standard",
      "In logic circuits, the number 1 usually represents:",
      mcq(
        [
          "off/low voltage",
          "on/high voltage",
          "zero volts exactly",
          "alternating current",
        ],
        1,
      ),
      "On / high voltage",
      ["Binary 1 = logic high; 0 = logic low.", "Logic level convention."],
    ),
    q1(
      "kcphys3-b-xray-17",
      "standard",
      "X-rays can be used to detect cracks in metal castings because:",
      mcq(
        [
          "metal expands",
          "cracks absorb less X-ray so appear as dark regions on the film",
          "X-rays melt metal",
          "cracks conduct electricity",
        ],
        1,
      ),
      "Cracks transmit more X-rays → darker regions on the radiograph",
      [
        "Differential absorption reveals internal defects.",
        "Industrial radiography.",
      ],
    ),
    q1(
      "kcphys3-b-xray-18",
      "standard",
      "The output of an OR gate with inputs 0 and 1 is:",
      num(1),
      "1",
      ["OR outputs 1 when any input is 1.", "OR truth table."],
    ),
    q1(
      "kcphys3-b-xray-19",
      "standard",
      "A half-wave rectifier uses:",
      mcq(["two diodes", "one diode", "a transistor", "a capacitor only"], 1),
      "One diode",
      ["A single diode passes one half-cycle of a.c.", "Half-wave rectifier."],
    ),
    bq({
      key: "kcphys3-b-xray-20",
      difficulty: "advanced",
      prompt:
        "A logic circuit has two inputs A and B feeding an AND gate, whose output feeds a NOT gate. (a) Write the truth table for inputs (0,0), (0,1), (1,0), (1,1). (b) Name the resulting two-gate combination.",
      answer: text(["NAND gate", "outputs 1,1,1,0"]),
      finalAnswer: "Outputs: 1, 1, 1, 0 — this is a NAND gate",
      steps: [
        [
          "AND outputs: 0, 0, 0, 1 for inputs (0,0),(0,1),(1,0),(1,1).",
          "AND truth table.",
          "M1",
        ],
        ["NOT inverts: 1, 1, 1, 0.", "Apply NOT to each output.", "M1"],
        [
          "NOT-AND = NAND, a universal gate.",
          "Identify the combination.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-b-xray-21",
      "advanced",
      "Increasing the voltage across an X-ray tube will:",
      mcq(
        [
          "decrease X-ray intensity",
          "increase the maximum frequency/energy of emitted X-rays",
          "change X-rays to visible light",
          "stop electron emission",
        ],
        1,
      ),
      "Increase the maximum frequency/energy of the X-rays",
      [
        "Higher electron energy → more energetic bremsstrahlung photons (Duane–Hunt).",
        "X-ray tube voltage effect.",
      ],
    ),
    q1(
      "kcphys3-b-xray-22",
      "advanced",
      "In a transistor used as a switch, the transistor is 'on' (conducting) when:",
      mcq(
        [
          "base current is zero",
          "base current is sufficient to drive collector current",
          "collector is reverse biased only",
          "emitter is open",
        ],
        1,
      ),
      "Sufficient base current is applied to drive collector current",
      [
        "Base current controls whether the switch conducts.",
        "Transistor as switch.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Communication systems and hydrostatics                               */
/* ------------------------------------------------------------------ */

const communicationHydrostatics = makeConcept({
  slug: "communication-hydrostatics",
  title: "Communication systems and deeper hydrostatics",
  summary:
    "Describe the blocks of a communication system and modulation, and apply pressure relations, manometers and Pascal's principle.",
  lesson: {
    objectives: [
      "Describe the components and signal flow of a communication system",
      "Explain amplitude and frequency modulation",
      "Apply P = hρg and manometer principles",
      "Apply Pascal's principle to hydraulic systems",
    ],
    explanation: [
      "Every communication system has three blocks: a transmitter (converts the message — sound, data — into an electrical signal), a channel (the medium carrying it — air, cable, fibre), and a receiver (detects and converts the signal back to usable form). An antenna radiates or collects radio waves.",
      "The information signal alone cannot travel far as radio waves, so it modulates a high-frequency carrier wave. In amplitude modulation (AM) the carrier's amplitude varies with the signal; in frequency modulation (FM) the carrier's frequency varies. FM is less affected by noise, which is why music uses FM.",
      "Pressure in a fluid: P = hρg for the pressure due to a liquid column of depth h, density ρ, in gravity g — plus atmospheric pressure on top. A manometer measures pressure difference as a height difference h = ΔP/(ρg). A U-tube manometer with mercury is the classic laboratory pressure gauge.",
      "Pascal's principle: pressure applied to an enclosed fluid is transmitted equally in all directions. In a hydraulic press, F1/A1 = F2/A2, so a small force on a small piston produces a large force on a large piston — mechanical advantage = A2/A1.",
    ],
    keyFacts: [
      {
        title: "Communication blocks",
        statement:
          "Transmitter → channel → receiver; antenna radiates radio waves.",
      },
      {
        title: "Modulation",
        statement:
          "AM varies carrier amplitude; FM varies carrier frequency with the signal.",
      },
      {
        title: "Liquid pressure",
        statement:
          "P = hρg + atmospheric; depends on depth and density, not container shape.",
      },
      {
        title: "Manometer",
        statement:
          "h = ΔP/(ρg) — pressure difference read as height difference.",
      },
      {
        title: "Pascal's principle",
        statement:
          "F1/A1 = F2/A2 — pressure transmitted equally through an enclosed fluid.",
      },
    ],
    workedExample: {
      problem:
        "A hydraulic press has pistons of areas 0.02 m² and 0.5 m². A force of 100 N is applied to the small piston. Find the force on the large piston.",
      steps: ["F2 = F1 × A2/A1 = 100 × 0.5/0.02 = 100 × 25 = 2500 N."],
      answer: "F2 = 2500 N.",
    },
    commonMistakes: [
      "Thinking pressure at the bottom depends on the container's shape — it depends only on depth and density",
      "Forgetting to add atmospheric pressure when total pressure is needed",
      "Confusing AM and FM — which property of the carrier varies",
      "Thinking the large piston needs more force — it needs less force for the same pressure",
    ],
    realLifeLink:
      "Hydraulic jacks lift cars in garages; dams are thicker at the base because pressure grows with depth; FM radio gives clearer sound than AM in Kenyan towns.",
  },
  principles: [
    {
      kind: "formula",
      title: "Hydrostatic pressure",
      statement:
        "P = hρg (gauge) or P = hρg + P_atm (total); manometer h = ΔP/(ρg).",
    },
    {
      kind: "law",
      title: "Pascal's principle",
      statement:
        "Pressure applied to an enclosed fluid is transmitted equally in all directions: F1/A1 = F2/A2.",
    },
    {
      kind: "convention",
      title: "Modulation",
      statement:
        "AM varies the carrier's amplitude; FM varies the carrier's frequency to carry the signal.",
    },
  ],
  questions: [
    q1(
      "kcphys3-b-comm-01",
      "foundation",
      "The three essential blocks of a communication system are:",
      text([
        "transmitter, channel, receiver",
        "battery, wire, bulb",
        "mic, speaker, switch",
      ]),
      "Transmitter, channel and receiver",
      [
        "Signal is converted, carried, then recovered.",
        "Communication blocks.",
      ],
    ),
    q1(
      "kcphys3-b-comm-02",
      "foundation",
      "In amplitude modulation (AM), the property of the carrier wave that varies is its:",
      mcq(["frequency", "amplitude", "speed", "wavelength in vacuum"], 1),
      "Amplitude",
      ["AM = amplitude modulation.", "AM definition."],
    ),
    q1(
      "kcphys3-b-comm-03",
      "foundation",
      "In frequency modulation (FM), the property of the carrier wave that varies is its:",
      mcq(["amplitude", "frequency", "speed", "direction"], 1),
      "Frequency",
      ["FM = frequency modulation.", "FM definition."],
    ),
    q1(
      "kcphys3-b-comm-04",
      "foundation",
      "An antenna in a radio system is used to:",
      mcq(
        [
          "store charge",
          "radiate or receive radio waves",
          "amplify sound",
          "convert d.c. to a.c.",
        ],
        1,
      ),
      "Radiate or receive radio waves",
      [
        "Transmitting antenna sends; receiving antenna collects.",
        "Antenna function.",
      ],
    ),
    q1(
      "kcphys3-b-comm-05",
      "foundation",
      "The channel in a communication system is:",
      text([
        "the medium carrying the signal",
        "the message itself",
        "the battery",
        "the code",
      ]),
      "The medium that carries the signal — air, cable or fibre",
      ["Channel = transmission medium.", "Define channel."],
    ),
    q1(
      "kcphys3-b-comm-06",
      "foundation",
      "FM radio is preferred to AM for music mainly because:",
      mcq(
        [
          "it uses less power",
          "it is less affected by noise and interference",
          "it needs no antenna",
          "it is always digital",
        ],
        1,
      ),
      "It is less affected by noise and interference",
      [
        "FM varies frequency, which noise affects less than amplitude.",
        "FM advantage.",
      ],
    ),
    q1(
      "kcphys3-b-comm-07",
      "foundation",
      "The pressure due to a liquid column of depth h and density ρ is:",
      mcq(["P = hρg", "P = ρgh only at surface", "P = h/ρg", "P = mgh"], 0),
      "P = hρg",
      [
        "Gauge pressure at depth h in a liquid.",
        "Hydrostatic pressure formula.",
      ],
    ),
    q1(
      "kcphys3-b-comm-08",
      "foundation",
      "A manometer measures:",
      mcq(
        [
          "temperature",
          "pressure difference as a height difference",
          "current",
          "density only",
        ],
        1,
      ),
      "Pressure difference as a height difference",
      ["h = ΔP/(ρg).", "Manometer function."],
    ),
    q1(
      "kcphys3-b-comm-09",
      "foundation",
      "Pascal's principle states that pressure applied to an enclosed fluid:",
      text([
        "decreases with depth",
        "is transmitted equally in all directions",
        "depends on container shape",
      ]),
      "Is transmitted equally in all directions",
      ["F/A equal everywhere in the fluid.", "State Pascal's principle."],
    ),
    q1(
      "kcphys3-b-comm-10",
      "standard",
      "A column of water 5 m deep (ρ = 1000 kg/m³, g = 10 N/kg) exerts a gauge pressure of:",
      num(50000, "Pa"),
      "P = 50 000 Pa",
      ["P = hρg = 5 × 1000 × 10 = 50 000 Pa.", "Apply P = hρg."],
    ),
    q1(
      "kcphys3-b-comm-11",
      "standard",
      "A U-tube manometer containing mercury (ρ = 13 600 kg/m³) shows a difference in levels of 10 cm. The pressure difference is (g = 10 N/kg):",
      num(13600, "Pa"),
      "ΔP = 13 600 Pa",
      [
        "ΔP = hρg = 0.1 × 13600 × 10 = 13 600 Pa.",
        "Manometer pressure difference.",
      ],
    ),
    q1(
      "kcphys3-b-comm-12",
      "standard",
      "A hydraulic press has small piston area 0.01 m² and large piston area 0.4 m². A force of 50 N on the small piston produces a force on the large piston of:",
      num(2000, "N"),
      "F2 = 2000 N",
      [
        "F2 = F1 A2/A1 = 50 × 0.4/0.01 = 50 × 40 = 2000 N.",
        "Apply Pascal's principle.",
      ],
    ),
    q1(
      "kcphys3-b-comm-13",
      "standard",
      "The mechanical advantage of a hydraulic press equals:",
      mcq(["F2/F1", "A2/A1", "A1/A2", "ρgh"], 1),
      "A2/A1",
      ["MA = ratio of piston areas = ratio of forces.", "Hydraulic advantage."],
    ),
    q1(
      "kcphys3-b-comm-14",
      "standard",
      "Pressure at the bottom of a swimming pool depends on:",
      mcq(
        [
          "the shape of the pool",
          "the depth of water and its density",
          "the width of the pool",
          "the colour of the water",
        ],
        1,
      ),
      "The depth and density of the water",
      [
        "P = hρg — shape is irrelevant (hydrostatic paradox).",
        "What determines liquid pressure.",
      ],
    ),
    q1(
      "kcphys3-b-comm-15",
      "standard",
      "A dam is built thicker at the base than at the top because:",
      mcq(
        [
          "it looks stronger",
          "pressure increases with depth so the base must withstand more force",
          "water is heavier at the bottom",
          "of wind loads",
        ],
        1,
      ),
      "Pressure increases with depth, so the base bears greater force",
      ["Force = pressure × area; depth gives high pressure.", "Dam design."],
    ),
    q1(
      "kcphys3-b-comm-16",
      "standard",
      "In a communication system, modulation is needed because:",
      mcq(
        [
          "the message signal cannot travel far as radio waves alone",
          "it saves batteries",
          "it increases volume",
          "it removes noise completely",
        ],
        0,
      ),
      "The message signal cannot travel far as radio waves by itself",
      [
        "A high-frequency carrier carries the information efficiently.",
        "Purpose of modulation.",
      ],
    ),
    q1(
      "kcphys3-b-comm-17",
      "standard",
      "Optical fibres are preferred over copper cables for long-distance communication because:",
      mcq(
        [
          "they are cheaper to install",
          "light signals suffer less attenuation and are immune to electromagnetic interference",
          "they carry more power",
          "they need no transmitter",
        ],
        1,
      ),
      "Light signals suffer less attenuation and no electromagnetic interference",
      [
        "Total internal reflection guides light along the fibre.",
        "Fibre optics advantage.",
      ],
    ),
    q1(
      "kcphys3-b-comm-18",
      "standard",
      "A mercury barometer measures:",
      mcq(
        [
          "temperature",
          "atmospheric pressure as a column height",
          "humidity",
          "wind speed",
        ],
        1,
      ),
      "Atmospheric pressure as a column height",
      ["P_atm = hρg with mercury column h ≈ 760 mm.", "Barometer function."],
    ),
    q1(
      "kcphys3-b-comm-19",
      "standard",
      "The pressure at a depth of 10 m in water (ρ = 1000 kg/m³, g = 10 N/kg), ignoring atmospheric pressure, is:",
      num(100000, "Pa"),
      "P = 100 000 Pa",
      [
        "P = hρg = 10 × 1000 × 10 = 100 000 Pa = 100 kPa.",
        "Deep water pressure.",
      ],
    ),
    bq({
      key: "kcphys3-b-comm-20",
      difficulty: "advanced",
      prompt:
        "A U-tube manometer containing oil of density 800 kg/m³ (g = 10 N/kg) is connected to a gas tank at one end and open to the atmosphere at the other. The oil column stands 0.25 m higher on the atmosphere side. (a) State what the height difference measures. (b) Calculate the gauge pressure of the gas.",
      answer: num(2000, "Pa"),
      finalAnswer: "Measures pressure difference; gas gauge pressure = 2000 Pa",
      steps: [
        [
          "The height difference h measures the pressure difference between gas and atmosphere.",
          "Manometer principle.",
          "M1",
        ],
        ["ΔP = hρg = 0.25 × 800 × 10 = 2000 Pa.", "Apply ΔP = hρg.", "A1"],
      ],
    }),
    q1(
      "kcphys3-b-comm-21",
      "advanced",
      "Two hydraulic pistons have areas in ratio 1:20. To lift a 4000 N load, the effort needed is:",
      num(200, "N"),
      "F = 200 N",
      ["F_effort = F_load × A1/A2 = 4000/20 = 200 N.", "Inverse area ratio."],
    ),
    q1(
      "kcphys3-b-comm-22",
      "advanced",
      "A scuba diver descends from 10 m to 20 m depth in a lake. The increase in pressure she experiences is approximately (ρ = 1000 kg/m³, g = 10):",
      num(100000, "Pa"),
      "ΔP ≈ 100 000 Pa",
      [
        "Δh = 10 m; ΔP = ρgΔh = 1000 × 10 × 10 = 100 000 Pa.",
        "Pressure increases linearly with depth.",
      ],
    ),
  ],
});

export const kcsePhysF3ExpandB: StrandSeed[] = [
  {
    slug: "waves-and-light",
    title: "Waves and Light",
    subStrands: [
      {
        slug: "wave-mechanics-deep",
        title: "Wave mechanics — deeper",
        description:
          "Wave equation, superposition, standing waves, beats and the Doppler effect.",
        concepts: [wavesDeep],
      },
      {
        slug: "light-phenomena-deep",
        title: "Light phenomena — deeper",
        description:
          "Interference, diffraction grating, polarisation and spectra.",
        concepts: [lightPhenomenaDeep],
      },
    ],
  },
  {
    slug: "modern-and-applied-physics",
    title: "Modern and Applied Physics",
    subStrands: [
      {
        slug: "photoelectric-nuclear",
        title: "Photoelectric effect and nuclear physics",
        description:
          "Photoelectric effect, wave-particle duality, radioactivity, half-life, fission and fusion.",
        concepts: [photoelectricDuality, nuclearPhysics],
      },
      {
        slug: "x-rays-electronics",
        title: "X-rays and electronics",
        description:
          "X-ray production and uses; diodes, transistors and logic gates.",
        concepts: [xRaysElectronics],
      },
      {
        slug: "communication-pressure",
        title: "Communication systems and hydrostatics",
        description:
          "Communication blocks and modulation; liquid pressure, manometers and Pascal's principle.",
        concepts: [communicationHydrostatics],
      },
    ],
  },
];
