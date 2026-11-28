import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { BarChartDiagram } from "../../../schema/diagram.ts";
import {
  flow,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Physics, Strand: Waves and Optics.
 * Sub-strands: properties of waves; radioactivity and stability of isotopes. */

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

/** Frozen wave diagram for questions that ask the learner to read values. */
const waveQ = (
  wave: "transverse" | "longitudinal",
  amplitude: number,
  wavelength: number,
  frequency: number,
) =>
  sim(
    { kind: "wave", wave, amplitude, wavelength, frequency, hideResult: true },
    { interactive: false },
  );

/** Frozen decay curve; the readout is hidden so it does not give the answer away. */
const decayQ = (
  halfLife: number,
  initialMass: number,
  unit: "days" | "minutes" | "years" | "hours",
) =>
  sim(
    { kind: "halfLife", halfLife, initialMass, unit, hideResult: true },
    { interactive: false },
  );

/* ------------------------------------------------------------------ */
/* Properties of waves                                                 */
/* ------------------------------------------------------------------ */

const classifyWave = net(
  "Classifying a wave",
  [
    ["q1", "Needs a material medium?", 0.5, 0, "search", "decision"],
    ["em", "Electromagnetic (light)", 0.08, 0.5, "sun", "result"],
    ["q2", "Vibration along travel path?", 0.82, 0.45, "search", "decision"],
    ["lon", "Longitudinal (sound)", 0.4, 1, "ear", "result"],
    ["tra", "Transverse (water ripples)", 1, 1, "droplets", "result"],
  ],
  [
    ["q1", "em", "No"],
    ["q1", "q2", "Yes (mechanical)"],
    ["q2", "lon", "Yes"],
    ["q2", "tra", "No"],
  ],
  [
    [
      "Does it need a medium?",
      "Mechanical waves need particles to carry them. Electromagnetic waves can travel through a vacuum, which is how sunlight reaches Earth.",
      "search",
    ],
    [
      "Which way do particles vibrate?",
      "If the particles vibrate parallel to the direction the wave travels, the wave is longitudinal. If they vibrate at right angles to it, the wave is transverse.",
      "ear",
    ],
  ],
  { aspect: 1.1, caption: "A decision tree for naming a type of wave." },
);

const waveTypes = makeConcept({
  slug: "types-and-quantities-of-waves",
  title: "Types and quantities of waves",
  summary:
    "Tell mechanical from electromagnetic and transverse from longitudinal waves, define amplitude, wavelength, frequency and period, and use v = f lambda.",
  lesson: {
    objectives: [
      "Distinguish mechanical from electromagnetic waves and transverse from longitudinal waves",
      "Define amplitude, wavelength, frequency and period of a wave",
      "Use $T=\\frac{1}{f}$ and $v=f\\lambda$ to solve problems",
    ],
    explanation: [
      "A wave transfers energy from one place to another without moving the material permanently. A mechanical wave, such as sound or a ripple on a pond, needs a material medium (solid, liquid or gas) to travel through. An electromagnetic wave, such as light, radio waves or X-rays, needs no medium and can travel through a vacuum at $3\\times10^{8}$ m/s.",
      "In a transverse wave the particles vibrate at right angles to the direction of travel, forming crests and troughs. Water ripples and light are transverse. In a longitudinal wave the particles vibrate back and forth along the direction of travel, forming compressions (particles close together) and rarefactions (particles spread apart). Sound is longitudinal.",
      "Amplitude $a$ is the maximum displacement from the rest position; it tells us how much energy the wave carries. Wavelength $\\lambda$ is the distance between two successive crests (or two successive compressions). Frequency $f$ is the number of complete waves passing a point each second, measured in hertz (Hz). Period $T$ is the time for one complete wave, so $T=\\frac{1}{f}$.",
      "In one period the wave moves forward one wavelength, so its speed is $v=\\frac{\\lambda}{T}=f\\lambda$. Speed is in m/s when $f$ is in Hz and $\\lambda$ is in metres. When a wave moves from one medium into another its frequency stays the same, but its speed and wavelength change.",
    ],
    keyFacts: [
      {
        title: "Wave equation",
        statement: "$v=f\\lambda$ and $T=\\frac{1}{f}$.",
      },
      {
        title: "Transverse and longitudinal",
        statement:
          "Transverse: vibration at right angles to travel. Longitudinal: vibration along the direction of travel.",
      },
      {
        title: "Medium",
        statement:
          "Mechanical waves need a medium; electromagnetic waves do not.",
      },
    ],
    workedExample: {
      problem:
        "A vibrating dipper makes 20 ripples in 4 s on a water surface. The distance between successive crests is 3 cm. Find the frequency, period and speed of the ripples.",
      diagram: waveQ("transverse", 1, 3, 5),
      steps: [
        "Frequency $f=\\frac{20}{4}=5$ Hz.",
        "Period $T=\\frac{1}{f}=\\frac{1}{5}=0.2$ s.",
        "Speed $v=f\\lambda=5\\times3=15$ cm/s.",
      ],
      answer: "f = 5 Hz, T = 0.2 s, v = 15 cm/s",
    },
    commonMistakes: [
      "Measuring wavelength from a crest to the next trough instead of crest to crest",
      "Confusing amplitude (height from the rest line) with the full height from trough to crest",
      "Forgetting to change cm to m or kHz to Hz before using $v=f\\lambda$",
    ],
    realLifeLink:
      "When a matatu stereo plays loudly, the sound is a longitudinal wave of compressions and rarefactions, while the radio signal that brings the music to it is an electromagnetic wave.",
    diagrams: [
      sim(
        {
          kind: "wave",
          wave: "transverse",
          amplitude: 2,
          wavelength: 8,
          frequency: 3,
        },
        {
          caption:
            "Change the amplitude, wavelength and frequency and watch the wave change.",
        },
      ),
      classifyWave,
      table(
        ["Feature", "Transverse wave", "Longitudinal wave"],
        [
          [
            "Vibration",
            "At right angles to travel",
            "Along the direction of travel",
          ],
          ["Shape", "Crests and troughs", "Compressions and rarefactions"],
          ["Example", "Water ripples, light", "Sound"],
        ],
        "Comparing wave types",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Wave equation", statement: "$v=f\\lambda$." },
    { kind: "formula", title: "Period", statement: "$T=\\frac{1}{f}$." },
  ],
  questions: [
    vq({
      key: "phy10-wave-1",
      difficulty: "foundation",
      prompt:
        "The wave shown has compressions and rarefactions. What type of wave is it?",
      diagram: waveQ("longitudinal", 2, 6, 3),
      answer: mcq(
        [
          "Transverse wave",
          "Longitudinal wave",
          "Electromagnetic wave",
          "Standing wave",
        ],
        1,
      ),
      finalAnswer: "Longitudinal wave",
      steps: [
        s(
          "Compressions and rarefactions are formed along the direction of travel",
          "This is the sign of a longitudinal wave.",
          "B1",
        ),
      ],
      notes: ["Sound is an example of a longitudinal wave."],
    }),
    vq({
      key: "phy10-wave-2",
      difficulty: "foundation",
      prompt:
        "The wave shown has a frequency of 5 Hz. Find its period in seconds.",
      diagram: waveQ("transverse", 2, 8, 5),
      answer: num(0.2, "s"),
      finalAnswer: "0.2 s",
      steps: [
        s("$T=\\frac{1}{f}$", "Period is the reciprocal of frequency.", "M1"),
        s("$T=\\frac{1}{5}=0.2$ s", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-wave-3",
      difficulty: "standard",
      prompt:
        "A note of frequency 250 Hz has a wavelength of 1.32 m in air. Find the speed of sound.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Frequency", "250 Hz"],
          ["Wavelength", "1.32 m"],
          ["Speed", "?"],
        ],
      ),
      answer: num(330, "m/s"),
      finalAnswer: "330 m/s",
      steps: [
        s("$v=f\\lambda$", "Wave equation.", "M1"),
        s("$v=250\\times1.32=330$ m/s", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-wave-4",
      difficulty: "standard",
      prompt: "Study the table. Which of these is NOT a mechanical wave?",
      diagram: table(
        ["Wave", "Source"],
        [
          ["Sound", "Drum"],
          ["Ripples", "Stone in Lake Victoria"],
          ["Wave on a rope", "Hand shaking the rope"],
          ["Light", "Sun"],
        ],
      ),
      answer: mcq(["Sound", "Ripples", "Wave on a rope", "Light"], 3),
      finalAnswer: "Light",
      steps: [
        s(
          "Light is electromagnetic and travels through a vacuum",
          "It needs no medium.",
          "B1",
        ),
        s(
          "The others need a medium",
          "Sound, water and rope are mechanical.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-wave-5",
      difficulty: "standard",
      prompt:
        "Name the maximum displacement of a particle from its rest position, shown as 3 units on the wave drawn.",
      diagram: waveQ("transverse", 3, 6, 2),
      answer: text("amplitude", "the amplitude", "wave amplitude"),
      finalAnswer: "Amplitude",
      steps: [
        s(
          "Maximum displacement from the rest position",
          "This is the definition of amplitude.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-wave-6",
      difficulty: "advanced",
      prompt:
        "Study the data taken on Lake Naivasha. Calculate the speed of the water waves in m/s.",
      diagram: table(
        ["Observation", "Value"],
        [
          ["Crests passing a point", "30 in 12 s"],
          ["Distance between crests", "0.5 m"],
          ["Speed", "?"],
        ],
      ),
      answer: num(1.25, "m/s"),
      finalAnswer: "1.25 m/s",
      steps: [
        s("$f=\\frac{30}{12}=2.5$ Hz", "Waves per second.", "M1 A1"),
        s("$v=f\\lambda=2.5\\times0.5$", "Wave equation.", "M1"),
        s("$v=1.25$ m/s", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

const rippleSteps = flow(
  "Using a ripple tank to show wave behaviour",
  [
    [
      "Level the tank",
      "Place the tank on a flat bench and pour in water to a depth of about 1 cm.",
      "droplets",
    ],
    [
      "Set up lamp and screen",
      "Fix a lamp above the tank and place a white sheet of paper under it, so the shadows of the ripples show on the paper.",
      "bulb",
    ],
    [
      "Switch on the dipper",
      "Switch on the motor so that the dipper makes regular ripples. Adjust the speed until the pattern looks still.",
      "zap",
    ],
    [
      "Add barriers or a glass plate",
      "A straight barrier shows reflection, a gap shows diffraction, and a shallow glass plate shows refraction.",
      "layers",
    ],
    [
      "Observe the pattern",
      "Watch how the ripples change direction, spread out or combine, and note the wavelength each time.",
      "eye",
    ],
  ],
  { caption: "The ripples act as a model for all waves." },
);

const waveBehaviour = makeConcept({
  slug: "wave-behaviour-in-a-ripple-tank",
  title: "Reflection, refraction, diffraction and interference",
  summary:
    "Describe and explain reflection, refraction, diffraction and interference of waves using a ripple tank.",
  lesson: {
    objectives: [
      "Describe reflection, refraction, diffraction and interference of water waves",
      "Explain how speed and wavelength change when waves enter shallow water",
      "Distinguish constructive from destructive interference",
    ],
    explanation: [
      "A ripple tank is a shallow tray of water with a lamp above it. The shadow of each ripple appears on a screen below, so we can see the wave pattern. A dipper makes the waves, and barriers or glass plates in the water show how waves behave.",
      "Reflection: waves bounce off a straight barrier. The angle of incidence equals the angle of reflection, $i=r$, both measured from the normal. The wavelength, frequency and speed do not change. Refraction: when waves pass from deep to shallow water they slow down. The frequency stays the same, so $v=f\\lambda$ shows that the wavelength gets shorter, and the waves bend towards the normal.",
      "Diffraction: waves spread out after passing through a gap or around an edge. The effect is greatest when the gap is about the same size as the wavelength. With a gap much wider than the wavelength, the waves pass through almost straight, with only slight bending at the edges. This is why you can hear a radio round a corner even though you cannot see it: sound has a long wavelength and diffracts around the door.",
      "Interference: when waves from two sources overlap, their displacements add. Where crest meets crest (or trough meets trough), the waves add to a larger displacement. This is constructive interference. Where a crest meets a trough, they cancel and the water stays almost flat. This is destructive interference. Two dippers produce a pattern of fixed lines of large and small disturbance. Destructive interference occurs where the path difference is an odd number of half wavelengths.",
    ],
    keyFacts: [
      {
        title: "Refraction",
        statement:
          "Deep to shallow: speed and wavelength decrease, frequency stays the same.",
      },
      {
        title: "Diffraction",
        statement:
          "Greatest when the gap is about the same size as the wavelength.",
      },
      {
        title: "Interference",
        statement:
          "Crest + crest gives constructive interference. Crest + trough gives destructive interference.",
      },
    ],
    workedExample: {
      problem:
        "Ripples of wavelength 3 cm and speed 30 cm/s move from deep into shallow water where the wavelength is 2 cm. Find the frequency and the new speed.",
      diagram: table(
        ["Quantity", "Deep water", "Shallow water"],
        [
          ["Wavelength", "3 cm", "2 cm"],
          ["Speed", "30 cm/s", "?"],
          ["Frequency", "?", "?"],
        ],
      ),
      steps: [
        "Deep water: $f=\\frac{v}{\\lambda}=\\frac{30}{3}=10$ Hz.",
        "Frequency does not change at the boundary, so $f=10$ Hz in shallow water.",
        "Shallow water: $v=f\\lambda=10\\times2=20$ cm/s.",
      ],
      answer: "f = 10 Hz; new speed = 20 cm/s",
    },
    commonMistakes: [
      "Saying the frequency changes when waves enter shallow water",
      "Drawing refracted waves bending away from the normal when they slow down",
      "Thinking diffraction needs a gap smaller than the wavelength; it is greatest when the gap is about equal to it",
    ],
    realLifeLink:
      "At the Mombasa coast, waves slow down and bend as they reach the shallow water near the beach, so they arrive almost parallel to the shore.",
    diagrams: [
      rippleSteps,
      sim(
        {
          kind: "wave",
          wave: "transverse",
          amplitude: 2,
          wavelength: 6,
          frequency: 4,
        },
        { caption: "Two waves like this one can add up when they overlap." },
      ),
      table(
        ["Behaviour", "Set-up in a ripple tank", "What happens"],
        [
          ["Reflection", "Straight barrier", "Waves bounce, i = r"],
          [
            "Refraction",
            "Glass plate (shallow water)",
            "Slower, shorter wavelength, bends",
          ],
          ["Diffraction", "Gap in barriers", "Waves spread out"],
          ["Interference", "Two dippers", "Lines of large and small waves"],
        ],
        "Wave behaviour in a ripple tank",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Law of reflection",
      statement: "The angle of incidence equals the angle of reflection.",
    },
    {
      kind: "property",
      title: "Refraction",
      statement:
        "Frequency is unchanged; speed and wavelength change together.",
    },
  ],
  questions: [
    vq({
      key: "phy10-wave-7",
      difficulty: "foundation",
      prompt:
        "Ripples move from deep water into shallow water. Study the table and give the frequency of the ripples in shallow water in hertz.",
      diagram: table(
        ["Quantity", "Deep water", "Shallow water"],
        [
          ["Wavelength", "3 cm", "2 cm"],
          ["Frequency", "10 Hz", "?"],
          ["Speed", "30 cm/s", "20 cm/s"],
        ],
      ),
      answer: num(10, "Hz"),
      finalAnswer: "10 Hz",
      steps: [
        s(
          "Frequency is set by the source and does not change at the boundary",
          "Refraction changes speed and wavelength only.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-wave-8",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the behaviour of waves marked ? (waves spreading out after passing through a gap).",
      diagram: table(
        ["Behaviour", "Description"],
        [
          ["Reflection", "Waves bounce off a barrier"],
          ["?", "Waves spread out after a gap"],
          ["Refraction", "Waves bend when speed changes"],
        ],
      ),
      answer: text("diffraction", "diffraction of waves"),
      finalAnswer: "Diffraction",
      steps: [
        s(
          "Spreading of waves through a gap or round an edge",
          "This is the definition of diffraction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-wave-9",
      difficulty: "standard",
      prompt:
        "In a ripple tank a crest from one dipper meets a crest from a second dipper at a point. What is observed at that point?",
      diagram: table(
        ["Waves meeting", "Result"],
        [
          ["Crest + crest", "?"],
          ["Crest + trough", "Water stays flat"],
        ],
      ),
      answer: mcq(
        [
          "A larger crest (constructive interference)",
          "A trough",
          "Flat water (destructive interference)",
          "A crest of the same size",
        ],
        0,
      ),
      finalAnswer: "A larger crest (constructive interference)",
      steps: [
        s(
          "The displacements of the two crests add",
          "Superposition of waves.",
          "B1",
        ),
        s("Constructive interference", "Larger disturbance results.", "B1"),
      ],
    }),
    vq({
      key: "phy10-wave-10",
      difficulty: "standard",
      prompt:
        "Waves of wavelength 4 cm and frequency 6 Hz in deep water move into shallow water where their speed is 15 cm/s. Find the wavelength in the shallow water in cm.",
      diagram: table(
        ["Quantity", "Deep water", "Shallow water"],
        [
          ["Wavelength", "4 cm", "?"],
          ["Frequency", "6 Hz", "6 Hz"],
          ["Speed", "24 cm/s", "15 cm/s"],
        ],
      ),
      answer: num(2.5, "cm"),
      finalAnswer: "2.5 cm",
      steps: [
        s("Frequency stays $6$ Hz", "It does not change on refraction.", "B1"),
        s(
          "$\\lambda=\\frac{v}{f}=\\frac{15}{6}$",
          "Rearrange $v=f\\lambda$.",
          "M1",
        ),
        s("$\\lambda=2.5$ cm", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-wave-11",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to use a ripple tank. What is the missing step (marked ?)?",
      diagram: flow("Using a ripple tank", [
        ["Level the tank", "Pour in about 1 cm of water."],
        ["Set up lamp and screen", "Lamp above, white paper below."],
        ["?"],
        ["Add a barrier or gap", "Barriers show reflection and diffraction."],
        ["Observe the pattern", "Note any change in direction or wavelength."],
      ]),
      answer: mcq(
        [
          "Switch on the motor so the dipper makes ripples",
          "Remove all the water",
          "Switch off the lamp",
          "Heat the water",
        ],
        0,
      ),
      finalAnswer: "Switch on the motor so the dipper makes ripples",
      steps: [
        s(
          "Waves must be produced before any barrier can change them",
          "The dipper is the wave source.",
          "B1",
        ),
        s("Switch on the motor", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-wave-12",
      difficulty: "advanced",
      prompt:
        "Two dippers S1 and S2 produce waves of wavelength 4 cm in phase. A point P is 10 cm from S1 and 12 cm from S2. What type of interference occurs at P? (constructive or destructive)",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Wavelength", "4 cm"],
          ["Distance from S1", "10 cm"],
          ["Distance from S2", "12 cm"],
        ],
      ),
      answer: text("destructive", "destructive interference"),
      finalAnswer: "Destructive",
      steps: [
        s("Path difference $=12-10=2$ cm", "Subtract the distances.", "M1"),
        s(
          "$2\\text{ cm}=\\frac{\\lambda}{2}$",
          "Compare with the wavelength.",
          "M1",
        ),
        s(
          "Crest meets trough, so interference is destructive",
          "Half a wavelength out of step.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Radioactivity and stability of isotopes                             */
/* ------------------------------------------------------------------ */

const isotopeTable = table(
  ["Isotope", "Protons", "Neutrons", "Nucleon number"],
  [
    ["Carbon-12", "6", "6", "12"],
    ["Carbon-13", "6", "7", "13"],
    ["Carbon-14", "6", "8", "14"],
  ],
  "Isotopes of carbon",
  "Same proton number, different neutron numbers.",
);

const isotopes = makeConcept({
  slug: "isotopes-and-nuclide-notation",
  title: "Isotopes and nuclide notation",
  summary:
    "Define isotopes, write nuclides as plain text (such as C-14), count neutrons and explain why some nuclei are unstable.",
  lesson: {
    objectives: [
      "Define proton number, nucleon number and isotopes",
      "Write and read nuclides such as C-14 and U-238 and find the number of neutrons",
      "Explain why some isotopes are stable and others radioactive",
    ],
    explanation: [
      "The nucleus of an atom contains protons and neutrons, together called nucleons. The proton number $Z$ is the number of protons, and it decides which element the atom is. The nucleon number (mass number) $A$ is the total number of protons and neutrons, so the number of neutrons is $A-Z$.",
      "We name a nuclide by the element and its nucleon number, for example C-14 (carbon with 14 nucleons) or U-238. In textbooks you may also see it written with $A$ at the top left of the symbol and $Z$ at the bottom left. For C-14, $Z=6$ and $A=14$, so it has $14-6=8$ neutrons.",
      "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have the same chemical properties because they have the same number of electrons, but different masses. Carbon has three common isotopes: C-12, C-13 and C-14.",
      "Some isotopes are stable, while others are unstable. Light stable nuclei have about as many neutrons as protons. A nucleus with too many neutrons, too few neutrons, or one that is very heavy (above lead, $Z=82$), is unstable. An unstable nucleus emits radiation to become more stable, and this process is called radioactive decay. It happens spontaneously and is not affected by heat, pressure or chemical reactions.",
    ],
    keyFacts: [
      { title: "Neutrons", statement: "Number of neutrons $=A-Z$." },
      {
        title: "Isotopes",
        statement: "Same proton number, different neutron number.",
      },
      {
        title: "Radioactivity",
        statement:
          "Unstable nuclei decay spontaneously, emitting alpha, beta or gamma radiation.",
      },
    ],
    workedExample: {
      problem:
        "Chlorine-37 has a proton number of 17. How many protons, neutrons and electrons are in a neutral atom of Cl-37?",
      diagram: sim({ kind: "atom", protons: 17, neutrons: 20, electrons: 17 }),
      steps: [
        "Protons $=Z=17$.",
        "Neutrons $=A-Z=37-17=20$.",
        "A neutral atom has equal numbers of protons and electrons, so electrons $=17$.",
      ],
      answer: "17 protons, 20 neutrons, 17 electrons",
    },
    commonMistakes: [
      "Using the nucleon number as the number of neutrons",
      "Saying isotopes have different numbers of protons",
      "Thinking isotopes behave differently in chemical reactions",
    ],
    realLifeLink:
      "Carbon-14 is a radioactive isotope found in tiny amounts in every living thing, from sukuma wiki to people, and it is the key to dating ancient fossils.",
    diagrams: [
      sim(
        { kind: "atom", protons: 6, neutrons: 8 },
        {
          caption:
            "Carbon-14: 6 protons and 8 neutrons. Add or remove neutrons to see other isotopes.",
        },
      ),
      isotopeTable,
    ],
  },
  principles: [
    { kind: "formula", title: "Neutron number", statement: "Neutrons $=A-Z$." },
    {
      kind: "definition",
      title: "Isotopes",
      statement:
        "Atoms of the same element with the same proton number but different neutron numbers.",
    },
  ],
  questions: [
    vq({
      key: "phy10-rad-1",
      difficulty: "foundation",
      prompt:
        "The atom shown is carbon-14 (6 protons). How many neutrons does it have?",
      diagram: sim(
        { kind: "atom", protons: 6, neutrons: 8, hideResult: true },
        { interactive: false },
      ),
      answer: num(8),
      finalAnswer: "8",
      steps: [
        s("Neutrons $=A-Z=14-6$", "Nucleon number minus proton number.", "M1"),
        s("$=8$", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What name is given to atoms of the same element with different numbers of neutrons (C-12, C-13 and C-14)?",
      diagram: isotopeTable,
      answer: text("isotopes", "isotope"),
      finalAnswer: "Isotopes",
      steps: [
        s(
          "Same proton number, different neutron number",
          "This is the definition of isotopes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-3",
      difficulty: "standard",
      prompt:
        "Cobalt-60 has a proton number of 27 and is used at Kenyatta National Hospital to treat cancer. How many neutrons are in one nucleus of Co-60?",
      diagram: table(
        ["Nuclide", "Proton number", "Nucleon number", "Neutrons"],
        [["Cobalt-60", "27", "60", "?"]],
      ),
      answer: num(33),
      finalAnswer: "33",
      steps: [
        s("Neutrons $=A-Z$", "Nucleon number minus proton number.", "M1"),
        s("$60-27=33$", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-4",
      difficulty: "standard",
      prompt:
        "Particles P, Q, R and S are shown in the table. Which two are isotopes of the same element?",
      diagram: table(
        ["Particle", "Proton number", "Nucleon number"],
        [
          ["P", "11", "23"],
          ["Q", "11", "24"],
          ["R", "12", "24"],
          ["S", "12", "25"],
        ],
      ),
      answer: mcq(["P and Q", "Q and R", "P and R", "P and S"], 0),
      finalAnswer: "P and Q",
      steps: [
        s(
          "Isotopes have the same proton number",
          "P and Q both have $Z=11$.",
          "M1",
        ),
        s(
          "Their nucleon numbers differ (23 and 24)",
          "So they are isotopes.",
          "A1",
        ),
      ],
      notes: [
        "R and S are also isotopes of each other, but this pair is not offered.",
      ],
    }),
    vq({
      key: "phy10-rad-5",
      difficulty: "standard",
      prompt:
        "The table shows the isotopes of hydrogen. Which one is radioactive?",
      diagram: table(
        ["Isotope", "Protons", "Neutrons"],
        [
          ["Hydrogen-1", "1", "0"],
          ["Hydrogen-2", "1", "1"],
          ["Hydrogen-3", "1", "2"],
        ],
      ),
      answer: mcq(
        ["Hydrogen-1", "Hydrogen-2", "Hydrogen-3", "None of them"],
        2,
      ),
      finalAnswer: "Hydrogen-3 (tritium)",
      steps: [
        s(
          "Light stable nuclei have about as many neutrons as protons",
          "H-1 and H-2 are stable.",
          "B1",
        ),
        s(
          "H-3 has too many neutrons, so it is unstable",
          "It emits beta radiation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-6",
      difficulty: "advanced",
      prompt:
        "A sodium ion has 11 protons, 12 neutrons and 10 electrons, as shown. Find its nucleon number.",
      diagram: sim(
        {
          kind: "atom",
          protons: 11,
          neutrons: 12,
          electrons: 10,
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: num(23),
      finalAnswer: "23 (the ion has a charge of +1)",
      steps: [
        s(
          "Nucleon number $=$ protons $+$ neutrons",
          "Electrons are not counted.",
          "M1",
        ),
        s("$11+12=23$", "Answer.", "A1"),
      ],
      notes: [
        "The ion has one more proton than electrons, so its charge is +1.",
      ],
    }),
  ],
});

const decisionTree = net(
  "Identifying radiation by its penetration",
  [
    ["d1", "Stopped by paper?", 0.5, 0, "search", "decision"],
    ["alpha", "Alpha particles", 0.05, 0.5, "atom", "result"],
    ["d2", "Stopped by few mm aluminium?", 0.78, 0.45, "search", "decision"],
    ["beta", "Beta particles", 0.5, 1, "zap", "result"],
    ["gamma", "Gamma rays (thick lead)", 1, 1, "warning", "result"],
  ],
  [
    ["d1", "alpha", "Yes"],
    ["d1", "d2", "No"],
    ["d2", "beta", "Yes"],
    ["d2", "gamma", "No"],
  ],
  [
    [
      "Test with paper",
      "Hold a sheet of paper between the source and a detector. If the count falls to background level, the radiation is alpha.",
      "search",
    ],
    [
      "Test with aluminium",
      "If radiation passes through paper, place a few millimetres of aluminium in the way. If it is stopped, the radiation is beta.",
      "shield",
    ],
    [
      "Test with lead",
      "Radiation that goes through aluminium is gamma. Thick lead or concrete is needed to reduce it.",
      "warning",
    ],
  ],
  {
    aspect: 1.1,
    caption:
      "Alpha is stopped by paper, beta by aluminium, gamma only reduced by thick lead.",
  },
);

const decayChain = (missing: boolean) =>
  net(
    "Decay chain of uranium-238",
    [
      ["u238", "U-238", 0, 0.15, "atom"],
      ["th234", "Th-234", 0.25, 0.85, "atom"],
      ["pa234", missing ? "?" : "Pa-234", 0.5, 0.15, "atom"],
      ["u234", "U-234", 0.75, 0.85, "atom"],
      ["th230", "Th-230", 1, 0.15, "atom"],
    ],
    [
      ["u238", "th234", "alpha"],
      ["th234", "pa234", "beta"],
      ["pa234", "u234", "beta"],
      ["u234", "th230", "alpha"],
    ],
    [
      [
        "Alpha decay",
        "U-238 loses 4 nucleons and 2 protons to become Th-234.",
        "atom",
      ],
      [
        "Beta decay",
        "A neutron changes to a proton, so the proton number rises by 1 but the nucleon number stays the same: Th-234 becomes Pa-234.",
        "zap",
      ],
      [
        "Beta decay again",
        "Pa-234 emits another beta particle and becomes U-234.",
        "zap",
      ],
      [
        "Alpha decay again",
        "U-234 emits an alpha particle and becomes Th-230.",
        "atom",
      ],
    ],
    {
      aspect: 1.5,
      caption:
        "Alpha decay lowers A by 4 and Z by 2. Beta decay raises Z by 1 and leaves A unchanged.",
    },
  );

const radiations = makeConcept({
  slug: "alpha-beta-and-gamma-radiation",
  title: "Alpha, beta and gamma radiation",
  summary:
    "Compare the nature, penetration and ionising power of alpha, beta and gamma radiation and balance decay equations.",
  lesson: {
    objectives: [
      "State the nature, charge and penetration of alpha, beta and gamma radiation",
      "Compare their ionising power and how they are deflected by electric fields",
      "Complete decay equations by balancing nucleon and proton numbers",
    ],
    explanation: [
      "An alpha particle is a helium nucleus: 2 protons and 2 neutrons, with charge $+2$. It is relatively heavy and slow, so it is stopped by a sheet of paper or a few centimetres of air. It is strongly ionising, because it knocks electrons off many atoms in a short distance. A beta particle is a fast electron from the nucleus, with charge $-1$. It passes through paper but is stopped by a few millimetres of aluminium, and is moderately ionising.",
      "Gamma rays are high-energy electromagnetic waves with no mass and no charge. They are very penetrating and are only reduced by thick lead or concrete. They are weakly ionising. In an electric field, alpha particles bend slightly towards the negative plate, beta particles bend strongly towards the positive plate, and gamma rays are not deflected.",
      "In alpha decay the nucleus loses 2 protons and 2 neutrons, so the nucleon number falls by 4 and the proton number falls by 2: $^{226}_{88}\\text{Ra}\\to{}^{222}_{86}\\text{Rn}+{}^{4}_{2}\\text{He}$. In beta decay a neutron changes into a proton and an electron, so the nucleon number is unchanged and the proton number rises by 1: $^{14}_{6}\\text{C}\\to{}^{14}_{7}\\text{N}+{}^{0}_{-1}\\text{e}$.",
      "Gamma emission changes neither the nucleon number nor the proton number. It usually follows alpha or beta decay and carries away extra energy. In every decay equation, the total nucleon number and total proton number must be the same on both sides. Radiation can be detected using a Geiger-Muller tube, which clicks for each particle that enters.",
    ],
    keyFacts: [
      {
        title: "Penetration",
        statement:
          "Alpha: paper. Beta: few mm of aluminium. Gamma: thick lead or concrete.",
      },
      { title: "Alpha decay", statement: "$A$ falls by 4 and $Z$ falls by 2." },
      {
        title: "Beta decay",
        statement: "$A$ stays the same and $Z$ rises by 1.",
      },
    ],
    workedExample: {
      problem:
        "Radium-226 (Z = 88) emits an alpha particle. Write the decay equation to find the daughter nuclide.",
      steps: [
        "An alpha particle is $^{4}_{2}\\text{He}$, so $A$ falls by 4 and $Z$ falls by 2.",
        "New $A=226-4=222$ and new $Z=88-2=86$.",
        "$^{226}_{88}\\text{Ra}\\to{}^{222}_{86}\\text{Rn}+{}^{4}_{2}\\text{He}$.",
      ],
      answer: "Radon-222, proton number 86",
    },
    commonMistakes: [
      "Saying gamma rays are particles with mass; they are electromagnetic waves",
      "Forgetting that beta decay raises the proton number by 1",
      "Writing the nucleon number as falling by 2 (not 4) for alpha decay",
    ],
    realLifeLink:
      "Smoke detectors in Nairobi offices contain a tiny source of alpha radiation, which is safe because the alpha particles are stopped by the casing and a few centimetres of air.",
    diagrams: [
      table(
        ["Property", "Alpha", "Beta", "Gamma"],
        [
          ["Nature", "Helium nucleus", "Fast electron", "EM wave"],
          ["Charge", "+2", "-1", "0"],
          ["Stopped by", "Paper", "Few mm aluminium", "Thick lead"],
          ["Ionising power", "Strong", "Medium", "Weak"],
        ],
        "Properties of radiations",
      ),
      decisionTree,
      decayChain(false),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Conservation in decay",
      statement:
        "Total nucleon number and total proton number are the same before and after a decay.",
    },
    {
      kind: "property",
      title: "Penetration",
      statement: "Alpha < beta < gamma.",
    },
  ],
  questions: [
    vq({
      key: "phy10-rad-7",
      difficulty: "foundation",
      prompt:
        "Use the flow chart. Which radiation is stopped by a sheet of paper?",
      diagram: decisionTree,
      answer: mcq(
        ["Alpha particles", "Beta particles", "Gamma rays", "All of them"],
        0,
      ),
      finalAnswer: "Alpha particles",
      steps: [
        s(
          "Follow Yes at 'Stopped by paper?'",
          "The chart leads to alpha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-8",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the radiation that is an electromagnetic wave (the cell marked ?).",
      diagram: table(
        ["Radiation", "Nature"],
        [
          ["Alpha", "Helium nucleus"],
          ["Beta", "Fast electron"],
          ["?", "Electromagnetic wave"],
        ],
      ),
      answer: text("gamma", "gamma rays", "gamma radiation", "gamma ray"),
      finalAnswer: "Gamma rays",
      steps: [
        s(
          "Gamma radiation is a high-energy electromagnetic wave",
          "It has no mass or charge.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-9",
      difficulty: "standard",
      prompt:
        "Polonium-210 (proton number 84) decays by emitting an alpha particle. Find the nucleon number of the new nuclide.",
      diagram: table(
        ["Nuclide", "Proton number", "Nucleon number"],
        [
          ["Po-210", "84", "210"],
          ["New nuclide", "82", "?"],
        ],
      ),
      answer: num(206),
      finalAnswer: "206",
      steps: [
        s(
          "Alpha decay reduces $A$ by 4",
          "An alpha particle has 4 nucleons.",
          "M1",
        ),
        s("$210-4=206$", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-10",
      difficulty: "standard",
      prompt:
        "Carbon-14 (proton number 6) decays by beta emission to nitrogen. What is the proton number of the nitrogen formed?",
      diagram: table(
        ["Nuclide", "Proton number", "Nucleon number"],
        [
          ["C-14", "6", "14"],
          ["Nitrogen", "?", "14"],
        ],
      ),
      answer: num(7),
      finalAnswer: "7",
      steps: [
        s(
          "In beta decay a neutron becomes a proton",
          "Proton number rises by 1.",
          "M1",
        ),
        s("$6+1=7$", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-11",
      difficulty: "standard",
      prompt:
        "Study the uranium-238 decay chain. Which nuclide belongs in the box marked ?",
      diagram: decayChain(true),
      answer: mcq(["Pa-234", "Th-233", "Ra-234", "U-235"], 0),
      finalAnswer: "Pa-234",
      steps: [
        s(
          "Th-234 (Z = 90) emits a beta particle",
          "A is unchanged, Z rises by 1.",
          "M1",
        ),
        s(
          "Z = 91 and A = 234, which is Pa-234",
          "Matches U-234 after the next beta decay.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-12",
      difficulty: "advanced",
      prompt:
        "Uranium-238 (Z = 92) finally decays to lead-206 (Z = 82) by emitting alpha and beta particles. How many alpha particles are emitted?",
      diagram: table(
        ["Nuclide", "Proton number", "Nucleon number"],
        [
          ["U-238", "92", "238"],
          ["Pb-206", "82", "206"],
        ],
      ),
      answer: num(8),
      finalAnswer: "8 alpha particles (and 6 beta particles)",
      steps: [
        s(
          "Fall in nucleon number $=238-206=32$",
          "Only alpha decay changes $A$.",
          "M1",
        ),
        s(
          "Number of alpha particles $=\\frac{32}{4}=8$",
          "Each alpha carries away 4 nucleons.",
          "A1",
        ),
        s(
          "Z falls by 16 from alphas, but only by 10, so 6 beta particles",
          "Check using proton number.",
          "B1",
        ),
      ],
    }),
  ],
});

const carbonDecay: BarChartDiagram = {
  type: "barChart",
  categories: [
    "Now",
    "5 730 years",
    "11 460 years",
    "17 190 years",
    "22 920 years",
  ],
  values: [100, 50, 25, 12.5, 6.25],
  xLabel: "Time since the organism died",
  yLabel: "Carbon-14 left (%)",
  yStep: 25,
  caption: "Each 5 730 years the amount of C-14 halves.",
};

const halfLifeConcept = makeConcept({
  slug: "half-life-uses-and-safety",
  title: "Half-life, uses and safety",
  summary:
    "Define half-life, solve half-life problems, describe uses of radioisotopes in medicine, dating and agriculture, and state hazards and safety precautions.",
  lesson: {
    objectives: [
      "Define half-life and use it to find the remaining mass or the time taken",
      "Describe uses of radioisotopes in medicine, carbon dating and agriculture",
      "State the hazards of radiation and the safety precautions to follow",
    ],
    explanation: [
      "Radioactive decay is random: we cannot say when one nucleus will decay, but we can predict how many will decay in a given time. The half-life is the time taken for half of the radioactive nuclei in a sample to decay. It is also the time for the count rate to fall to half. Half-lives vary from a fraction of a second to billions of years.",
      "To solve a half-life problem, divide the time by the half-life to find the number of half-lives, then halve the amount that many times. An 80 g sample with a half-life of 6 hours falls to 40 g after 6 hours, 20 g after 12 hours, 10 g after 18 hours and 5 g after 24 hours. The decay curve falls steeply at first, then more slowly, but never reaches zero.",
      "Uses: in medicine, cobalt-60 gamma rays kill cancer cells in radiotherapy at hospitals such as Kenyatta National Hospital, iodine-131 treats thyroid disorders, and gamma rays sterilise syringes and surgical equipment. In archaeology, carbon-14 (half-life 5 730 years) dates fossils and wood: living things have a fixed fraction of C-14, which decays after death. In agriculture, a tracer such as phosphorus-32 shows how plants take up fertiliser, gamma rays sterilise male insects to control pests like tsetse flies, and radiation can preserve food and produce better crop varieties.",
      "Radiation can ionise the molecules in living cells. This causes burns, cell damage, cancer and genetic mutations. To stay safe, handle sources with tongs, store them in lead-lined containers, keep the time of exposure short, stay as far away as possible, wear a film badge to measure exposure, and display the radiation warning sign. Waste must be buried in sealed containers.",
    ],
    keyFacts: [
      {
        title: "Half-life",
        statement:
          "The time taken for half of the radioactive nuclei in a sample to decay.",
      },
      {
        title: "Number of half-lives",
        statement:
          "$n=\\frac{\\text{total time}}{\\text{half-life}}$, remaining fraction $=\\left(\\frac{1}{2}\\right)^{n}$.",
      },
      {
        title: "Safety",
        statement:
          "Use shielding, short exposure time and distance; never handle sources with bare hands.",
      },
    ],
    workedExample: {
      problem:
        "A sample of 80 g of a radioisotope has a half-life of 6 hours. Find the mass left after 24 hours.",
      diagram: decayQ(6, 80, "hours"),
      steps: [
        "Number of half-lives $=\\frac{24}{6}=4$.",
        "Mass: $80\\to40\\to20\\to10\\to5$ g.",
        "Mass left $=5$ g.",
      ],
      answer: "5 g",
    },
    commonMistakes: [
      "Thinking that all of the sample has decayed after two half-lives",
      "Dividing the mass by the number of half-lives instead of halving it each time",
      "Saying that heating a source makes it decay faster; decay rate is fixed",
    ],
    realLifeLink:
      "Scientists use carbon-14 to date fossils found around Lake Turkana, and Kenyan hospitals use sealed radioactive sources for cancer treatment under strict safety rules.",
    diagrams: [
      sim(
        { kind: "halfLife", halfLife: 6, initialMass: 80, unit: "hours" },
        {
          caption:
            "Move the slider and watch the mass halve after every half-life.",
        },
      ),
      carbonDecay,
      table(
        ["Area", "Radioisotope", "Use"],
        [
          [
            "Medicine",
            "Cobalt-60",
            "Kills cancer cells and sterilises equipment",
          ],
          ["Medicine", "Iodine-131", "Treats thyroid problems"],
          ["Archaeology", "Carbon-14", "Dating fossils and wood"],
          [
            "Agriculture",
            "Phosphorus-32",
            "Tracer for fertiliser uptake in plants",
          ],
        ],
        "Uses of radioisotopes",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Half-life",
      statement:
        "The time taken for half of the radioactive nuclei in a sample to decay.",
    },
    {
      kind: "formula",
      title: "Remaining amount",
      statement:
        "Remaining $=$ initial $\\times\\left(\\frac{1}{2}\\right)^{n}$, with $n=\\frac{t}{T_{1/2}}$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-rad-13",
      difficulty: "foundation",
      prompt:
        "Which statement best defines the half-life of a radioactive isotope? The decay curve is shown.",
      diagram: decayQ(5, 60, "days"),
      answer: mcq(
        [
          "The time for all the nuclei to decay",
          "The time for half of the nuclei to decay",
          "Half of the time the isotope is dangerous",
          "The time to lose half of its protons",
        ],
        1,
      ),
      finalAnswer: "The time for half of the nuclei to decay",
      steps: [
        s(
          "Half-life is the time for half the radioactive nuclei to decay",
          "This is the definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-14",
      difficulty: "foundation",
      prompt:
        "A 40 g sample of a radioisotope has a half-life of 3 days. Find the mass remaining after 3 days.",
      diagram: decayQ(3, 40, "days"),
      answer: num(20, "g"),
      finalAnswer: "20 g",
      steps: [
        s("One half-life has passed", "Time equals the half-life.", "B1"),
        s("$40\\div2=20$ g", "Halve once.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-15",
      difficulty: "standard",
      prompt:
        "A sample of 80 g has a half-life of 6 hours. Find the mass remaining after 24 hours.",
      diagram: decayQ(6, 80, "hours"),
      answer: num(5, "g"),
      finalAnswer: "5 g",
      steps: [
        s(
          "$n=\\frac{24}{6}=4$ half-lives",
          "Divide the time by the half-life.",
          "M1",
        ),
        s("$80\\to40\\to20\\to10\\to5$ g", "Halve four times.", "M1"),
        s("Mass $=5$ g", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-16",
      difficulty: "standard",
      prompt:
        "A radioisotope has a half-life of 5 days. How many days will it take for 64 g to decay until only 8 g is left?",
      diagram: decayQ(5, 64, "days"),
      answer: num(15, "days"),
      finalAnswer: "15 days",
      steps: [
        s("$64\\to32\\to16\\to8$ g", "Count the halvings.", "M1"),
        s("3 half-lives", "Three halvings.", "A1"),
        s("$3\\times5=15$ days", "Multiply by the half-life.", "A1"),
      ],
    }),
    vq({
      key: "phy10-rad-17",
      difficulty: "standard",
      prompt:
        "Study the table. Name the radioisotope used for dating ancient fossils and wood.",
      diagram: table(
        ["Radioisotope", "Use"],
        [
          ["Cobalt-60", "Treating cancer"],
          ["Iodine-131", "Thyroid treatment"],
          ["?", "Dating fossils and wood"],
          ["Phosphorus-32", "Tracer in plants"],
        ],
      ),
      answer: text(
        "carbon-14",
        "carbon 14",
        "c-14",
        "carbon14",
        "14c",
        "carbon fourteen",
      ),
      finalAnswer: "Carbon-14",
      steps: [
        s(
          "Living things take in C-14, which decays after death",
          "The remaining fraction shows the age.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-rad-18",
      difficulty: "advanced",
      prompt:
        "A fossil bone has one-eighth of the carbon-14 found in living bone. The half-life of carbon-14 is 5 730 years. Use the bar chart to find the age of the fossil in years.",
      diagram: carbonDecay,
      answer: num(17190, "years"),
      finalAnswer: "17 190 years",
      steps: [
        s(
          "$\\frac{1}{8}=\\left(\\frac{1}{2}\\right)^{3}$",
          "Three half-lives have passed.",
          "M1 A1",
        ),
        s(
          "$3\\times5\\,730=17\\,190$ years",
          "Multiply by the half-life.",
          "M1 A1",
        ),
      ],
    }),
  ],
});

export const wavesAndOptics: StrandSeed = {
  slug: "waves-and-optics",
  title: "Waves and Optics",
  subStrands: [
    {
      slug: "properties-of-waves",
      title: "Properties of Waves",
      description:
        "Types of waves, wave quantities, the wave equation and the behaviour of waves in a ripple tank.",
      concepts: [waveTypes, waveBehaviour],
    },
    {
      slug: "radioactivity-and-stability-of-isotopes",
      title: "Radioactivity and Stability of Isotopes",
      description:
        "Isotopes, alpha, beta and gamma radiation, half-life, uses of radioisotopes and radiation safety.",
      concepts: [isotopes, radiations, halfLifeConcept],
    },
  ],
};
