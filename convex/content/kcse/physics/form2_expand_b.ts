import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Physics expansion strand B.
 * New topics beyond form2.ts: circular motion, electrostatics (charges,
 * electric fields, capacitors intro), D.C. circuits (Ohm's law, series /
 * parallel, cells), electromagnetism (induction, generators, motors),
 * and waves (reflection, refraction, diffraction, interference).
 * Question keys are prefixed "kcphys2-b-". */

const circularMotion = makeConcept({
  slug: "circular-motion",
  title: "Circular motion",
  summary:
    "Describe uniform circular motion, calculate speed, period and centripetal force, and explain banking and applications.",
  lesson: {
    objectives: [
      "Define uniform circular motion and centripetal force",
      "Calculate speed, period and frequency of circular motion",
      "Apply F = mv²/r to calculate centripetal force",
      "Explain banking of roads and applications such as centrifuges",
    ],
    explanation: [
      "In uniform circular motion an object moves in a circle at constant speed but its velocity (a vector) continuously changes direction. Because velocity changes, there is acceleration directed towards the centre — the centripetal acceleration a = v²/r. The force causing this acceleration is the centripetal force F = mv²/r, also directed towards the centre.",
      "The relationships are: speed v = 2πr/T = 2πrf, where T is the period and f the frequency; angular speed ω = 2πf = v/r (in rad/s); centripetal force F = mv²/r = mω²r. Centripetal force is not a new kind of force — it is provided by tension, friction, gravity or the normal reaction depending on the situation.",
      "For a vehicle turning on a flat road, friction provides the centripetal force — the maximum safe speed depends on the coefficient of friction and the radius of the bend. On a banked road the normal reaction has a horizontal component that helps provide the centripetal force, allowing higher safe speeds.",
      "Applications include centrifuges (separating denser components), washing machines' spin cycles, satellites in orbit (gravity provides the centripetal force) and loop-the-loop rides where the normal reaction and weight together supply the force.",
    ],
    keyFacts: [
      {
        title: "Centripetal force",
        statement: "F = mv²/r = mω²r; always towards the centre.",
      },
      {
        title: "Speed relations",
        statement: "v = 2πr/T = 2πrf; ω = 2πf = v/r.",
      },
      {
        title: "Centripetal acceleration",
        statement: "a = v²/r towards the centre.",
      },
      {
        title: "Source of force",
        statement:
          "Friction, tension, gravity or normal reaction — never a separate force.",
      },
      {
        title: "Banking",
        statement:
          "Banked roads use the normal reaction's horizontal component; tanθ = v²/(rg).",
      },
    ],
    workedExample: {
      problem:
        "A stone of mass 0.5 kg is whirled in a horizontal circle of radius 1 m at a speed of 4 m/s. Calculate the centripetal force required.",
      steps: ["F = mv²/r = 0.5 × 16/1 = 8 N."],
      answer: "8 N.",
    },
    commonMistakes: [
      "Thinking centripetal force pushes the object outwards — it pulls towards the centre",
      "Using diameter instead of radius in F = mv²/r",
      "Confusing centripetal force with centrifugal force (which is fictitious in an inertial frame)",
      "Forgetting that speed is constant but velocity is not in uniform circular motion",
    ],
    realLifeLink:
      "Car tyres rely on friction for cornering; satellites orbit because gravity supplies the centripetal force; centrifuges in laboratories and washing machines spin at high speed to separate mixtures.",
  },
  principles: [
    {
      kind: "formula",
      title: "Centripetal force",
      statement: "F = mv²/r = mω²r; direction always towards the centre.",
    },
    {
      kind: "formula",
      title: "Circular motion relations",
      statement: "v = 2πr/T = 2πrf; ω = v/r; a = v²/r.",
    },
    {
      kind: "principle",
      title: "Source of centripetal force",
      statement:
        "Centripetal force is provided by friction, tension, gravity or normal reaction — it is not a separate force.",
    },
  ],
  questions: [
    q1(
      "kcphys2-b-circle-01",
      "foundation",
      "Centripetal force is the force that:",
      mcq(
        [
          "pushes an object away from the centre",
          "pulls an object towards the centre of its circular path",
          "slows the object down",
          "keeps the object's speed constant",
        ],
        1,
      ),
      "Pulls an object towards the centre of its circular path",
      [
        "'Centripetal' means centre-seeking.",
        "It causes the continuous change of direction.",
      ],
    ),
    q1(
      "kcphys2-b-circle-02",
      "foundation",
      "The formula for centripetal force is:",
      mcq(["F = mv²/r", "F = mgr", "F = mv/r²", "F = mr²v"], 0),
      "F = mv²/r",
      ["Centripetal force = mass × speed² ÷ radius.", "Recall the formula."],
    ),
    q1(
      "kcphys2-b-circle-03",
      "foundation",
      "In uniform circular motion, which quantity stays constant?",
      mcq(["velocity", "acceleration", "speed", "direction"], 2),
      "Speed",
      [
        "Speed is constant; velocity changes because direction changes.",
        "Uniform means constant speed.",
      ],
    ),
    q1(
      "kcphys2-b-circle-04",
      "foundation",
      "The centripetal acceleration of an object in circular motion is directed:",
      mcq(
        [
          "tangentially",
          "away from the centre",
          "towards the centre",
          "vertically upwards",
        ],
        2,
      ),
      "Towards the centre",
      [
        "Acceleration accompanies the centripetal force — both point to the centre.",
        "a = v²/r towards centre.",
      ],
    ),
    q1(
      "kcphys2-b-circle-05",
      "foundation",
      "The speed of an object in circular motion is given by:",
      mcq(["v = 2πr/T", "v = 2πT/r", "v = r/T", "v = 2πrf²"], 0),
      "v = 2πr/T",
      ["Circumference ÷ period = speed.", "v = 2πrf also works."],
    ),
    q1(
      "kcphys2-b-circle-06",
      "foundation",
      "Centripetal force is provided by:",
      mcq(
        [
          "a separate 'centripetal force' acting alone",
          "friction, tension, gravity or normal reaction",
          "the object's mass alone",
          "air resistance always",
        ],
        1,
      ),
      "Friction, tension, gravity or normal reaction",
      [
        "Centripetal force is a role played by real forces.",
        "No object is pulled by a 'centripetal force' directly.",
      ],
    ),
    q1(
      "kcphys2-b-circle-07",
      "foundation",
      "The SI unit of angular speed ω is:",
      mcq(["m/s", "rad/s", "N m", "Hz only"], 1),
      "rad/s",
      ["ω = 2πf in radians per second.", "Angular speed unit."],
    ),
    q1(
      "kcphys2-b-circle-08",
      "standard",
      "A stone of mass 0.5 kg is whirled in a circle of radius 1 m at 4 m/s. The centripetal force needed is:",
      num(8, "N"),
      "8 N",
      ["F = mv²/r = 0.5 × 16/1 = 8 N.", "Apply F = mv²/r."],
    ),
    q1(
      "kcphys2-b-circle-09",
      "standard",
      "A body moves in a circle of radius 0.5 m with period 0.5 s. Its speed is approximately:",
      num(6.28, "m/s", 0.01),
      "≈ 6.28 m/s (2π m/s)",
      [
        "v = 2πr/T = 2π × 0.5/0.5 = 2π ≈ 6.28 m/s.",
        "Speed = circumference ÷ period.",
      ],
    ),
    q1(
      "kcphys2-b-circle-10",
      "standard",
      "A car rounds a bend of radius 50 m at 20 m/s. If the car's mass is 1000 kg, the centripetal force required is:",
      num(8000, "N"),
      "8000 N",
      ["F = 1000 × 400/50 = 8000 N.", "F = mv²/r."],
    ),
    q1(
      "kcphys2-b-circle-11",
      "standard",
      "Doubling the speed of an object in circular motion of fixed radius multiplies the required centripetal force by:",
      mcq(["2", "4", "8", "1/2"], 1),
      "4",
      ["F ∝ v² — doubling v quadruples F.", "Squared dependence on speed."],
    ),
    q1(
      "kcphys2-b-circle-12",
      "standard",
      "Doubling the radius of the circle while keeping speed constant halves the centripetal force because:",
      mcq(
        [
          "mass halves",
          "F = mv²/r is inversely proportional to r",
          "speed must halve",
          "friction doubles",
        ],
        1,
      ),
      "F = mv²/r is inversely proportional to r",
      ["F ∝ 1/r at fixed v.", "Larger radius needs less force."],
    ),
    q1(
      "kcphys2-b-circle-13",
      "standard",
      "The angular speed ω of an object moving at 10 m/s in a circle of radius 2 m is:",
      num(5, "rad/s"),
      "5 rad/s",
      ["ω = v/r = 10/2 = 5 rad/s.", "Angular speed = linear speed ÷ radius."],
    ),
    q1(
      "kcphys2-b-circle-14",
      "standard",
      "For a car turning on a flat road, the centripetal force is supplied by:",
      mcq(
        [
          "the engine",
          "sideways friction between tyres and road",
          "gravity alone",
          "the steering wheel force directly",
        ],
        1,
      ),
      "Sideways friction between tyres and road",
      [
        "Friction towards the centre of the bend provides F = mv²/r.",
        "Tyres grip the road sideways.",
      ],
    ),
    q1(
      "kcphys2-b-circle-15",
      "standard",
      "A satellite orbits Earth because:",
      mcq(
        [
          "it is pushed by rockets",
          "gravity supplies the centripetal force",
          "there is no gravity in space",
          "air pressure pushes it",
        ],
        1,
      ),
      "Gravity supplies the centripetal force",
      [
        "Earth's gravity pulls the satellite towards the centre — providing the centripetal force.",
        "Orbit = continuous free fall.",
      ],
    ),
    q1(
      "kcphys2-b-circle-16",
      "standard",
      "In a washing machine spin cycle, clothes are pressed against the drum by:",
      mcq(
        [
          "gravity",
          "the normal reaction providing centripetal force",
          "air pressure",
          "static friction only",
        ],
        1,
      ),
      "The normal reaction providing centripetal force",
      [
        "The drum wall pushes clothes inwards — the normal reaction is the centripetal force.",
        "Spin dries clothes by flinging water outwards.",
      ],
    ),
    q1(
      "kcphys2-b-circle-17",
      "advanced",
      "A banked road is designed so that the normal reaction's horizontal component supplies the centripetal force. For a bend of radius r at speed v, the banking angle θ satisfies approximately:",
      mcq(
        ["tan θ = v²/(rg)", "tan θ = rg/v²", "sin θ = v/r", "cos θ = v²/r"],
        0,
      ),
      "tan θ = v²/(rg)",
      [
        "Resolving forces on a banked surface gives tanθ = v²/(rg).",
        "Ideal banking angle for frictionless turn.",
      ],
    ),
    q1(
      "kcphys2-b-circle-18",
      "advanced",
      "An object of mass 2 kg moves in a horizontal circle of radius 0.5 m at 6 m/s. The centripetal force is:",
      num(144, "N"),
      "144 N",
      ["F = 2 × 36/0.5 = 72/0.5 = 144 N.", "F = mv²/r."],
    ),
    q1(
      "kcphys2-b-circle-19",
      "advanced",
      "A stone on a string moves in a horizontal circle. If the string breaks, the stone will:",
      mcq(
        [
          "continue in a circle",
          "move off tangentially in a straight line (ignoring gravity)",
          "spiral inwards",
          "stop immediately",
        ],
        1,
      ),
      "Move off tangentially in a straight line (ignoring gravity)",
      [
        "Once the centripetal force vanishes, velocity is unchanged → straight-line motion.",
        "Newton's first law: no force → constant velocity.",
      ],
    ),
    q1(
      "kcphys2-b-circle-20",
      "advanced",
      "A car of mass 1200 kg rounds a bend of radius 100 m at 30 m/s. The minimum coefficient of friction needed (g = 10) is approximately:",
      num(0.9, undefined, 0.01),
      "≈ 0.9",
      [
        "Friction = mv²/r = 1200 × 900/100 = 10,800 N; μ = F/(mg) = 10800/(12000) = 0.9.",
        "μ = v²/(rg).",
      ],
    ),
    q1(
      "kcphys2-b-circle-21",
      "standard",
      "The period T of circular motion is the:",
      mcq(
        [
          "time for one complete revolution",
          "distance travelled per second",
          "radius of the circle",
          "number of revolutions per second",
        ],
        0,
      ),
      "Time for one complete revolution",
      ["Period = time per orbit; frequency = 1/T.", "Definitions of T and f."],
    ),
    q1(
      "kcphys2-b-circle-22",
      "standard",
      "An object completes 10 revolutions in 5 s. Its frequency is:",
      num(2, "Hz"),
      "2 Hz",
      ["f = 10/5 = 2 Hz.", "Frequency = revolutions ÷ time."],
    ),
    q1(
      "kcphys2-b-circle-23",
      "standard",
      "For the same speed, an object in a SMALLER circle requires:",
      mcq(
        [
          "less centripetal force",
          "more centripetal force",
          "the same force",
          "no force",
        ],
        1,
      ),
      "More centripetal force",
      ["F ∝ 1/r — smaller r means larger F.", "Tighter turn needs more force."],
    ),
    q1(
      "kcphys2-b-circle-24",
      "advanced",
      "Two objects of masses 1 kg and 4 kg move in circles of the same radius at the same speed. The ratio of their centripetal forces is:",
      mcq(["1:4", "4:1", "1:1", "1:16"], 0),
      "1:4",
      [
        "F = mv²/r — same v and r → F ∝ m → 1:4.",
        "Force proportional to mass.",
      ],
    ),
    q1(
      "kcphys2-b-circle-25",
      "standard",
      "In a centrifuge, denser particles move outwards because:",
      mcq(
        [
          "they are heavier so gravity pulls them",
          "they need a larger centripetal force than the liquid can provide",
          "they are repelled by the tube",
          "air pushes them out",
        ],
        1,
      ),
      "They need a larger centripetal force than the liquid can provide",
      [
        "Required F = mv²/r grows with density; insufficient force → they drift outwards.",
        "Separation relies on density differences.",
      ],
    ),
    q1(
      "kcphys2-b-circle-26",
      "foundation",
      "Centripetal acceleration is given by:",
      mcq(["a = v/r", "a = v²/r", "a = vr", "a = r/v"], 1),
      "a = v²/r",
      ["Acceleration = v²/r towards centre.", "Recall the formula."],
    ),
    q1(
      "kcphys2-b-circle-27",
      "advanced",
      "A pilot in a loop-the-loop feels heavier at the bottom because:",
      mcq(
        [
          "gravity doubles",
          "the normal reaction must supply centripetal force upward while weight also acts downward",
          "speed is maximum there",
          "air pressure increases",
        ],
        1,
      ),
      "The normal reaction must supply centripetal force upward while weight also acts downward",
      [
        "At the bottom, N − mg = mv²/r → N = mg + mv²/r, so apparent weight is greater.",
        "Apparent weight exceeds true weight.",
      ],
    ),
    q1(
      "kcphys2-b-circle-28",
      "standard",
      "An object moving in a circle of radius 3 m has speed 6 m/s. Its angular speed is:",
      num(2, "rad/s"),
      "2 rad/s",
      ["ω = v/r = 6/3 = 2 rad/s.", "ω = v/r."],
    ),
  ],
});

const electrostatics = makeConcept({
  slug: "electrostatics",
  title: "Electrostatics",
  summary:
    "Explain charging by friction, contact and induction, electric fields, Coulomb's law and simple capacitors.",
  lesson: {
    objectives: [
      "Describe charging by friction, contact and induction",
      "State Coulomb's law and the electric field concept",
      "Explain lightning, earthing and lightning conductors",
      "Describe how a simple capacitor stores charge",
    ],
    explanation: [
      "Electrostatics studies charges at rest. There are two types — positive and negative — and like charges repel while unlike charges attract. Charge is measured in coulombs (C); the electron carries charge −1.6 × 10⁻¹⁹ C. Objects are charged by friction (transfer of electrons, e.g. a rubbed balloon attracting hair), by contact (sharing charge, e.g. charging a gold-leaf electroscope by touch) and by induction (charge separation without contact, then earthing to make it permanent).",
      "Coulomb's law gives the force between two point charges: F = kq1q2/r² where k = 9 × 10⁹ N m²/C². The force decreases with the square of separation and is attractive for unlike charges, repulsive for like charges. The electric field E at a point is force per unit charge: E = F/q (N/C), directed away from positive charges and towards negative charges; field lines show direction and strength.",
      "Charged objects attract neutral conductors by induction — the near side is induced opposite and the far side same. Lightning is a huge electrostatic discharge; lightning conductors (tall earthed metal rods) safely channel the charge to earth. Earthing prevents dangerous charge build-up on metal objects.",
      "A capacitor stores electric charge when a p.d. is applied across its plates; capacitance C = Q/V is measured in farads (F). Simple capacitors have two parallel plates separated by an insulator (dielectric). Applications include camera flash units, smoothing power supplies and tuning circuits.",
    ],
    keyFacts: [
      {
        title: "Charge types",
        statement:
          "Like charges repel; unlike attract; charge unit = coulomb (C).",
      },
      {
        title: "Charging methods",
        statement: "Friction, contact and induction.",
      },
      {
        title: "Coulomb's law",
        statement:
          "F = kq1q2/r²; k = 9 × 10⁹ N m²/C²; inverse-square with distance.",
      },
      {
        title: "Electric field",
        statement:
          "E = F/q (N/C); field lines point away from + and towards −.",
      },
      {
        title: "Capacitor",
        statement: "C = Q/V (farads); stores charge between plates.",
      },
    ],
    workedExample: {
      problem:
        "Two point charges of +1 μC each are 0.3 m apart. Calculate the force between them. (k = 9 × 10⁹)",
      steps: [
        "F = kq1q2/r² = 9×10⁹ × (1×10⁻⁶)² / 0.09 = 9×10⁹ × 10⁻¹² / 0.09 = 9×10⁻³/0.09 = 0.1 N.",
        "The force is repulsive.",
      ],
      answer: "0.1 N, repulsive.",
    },
    commonMistakes: [
      "Thinking like charges attract — they repel",
      "Forgetting charge is quantised — charge comes in multiples of e",
      "Using r instead of r² in Coulomb's law",
      "Confusing capacitance (C = Q/V) with charge itself",
    ],
    realLifeLink:
      "Photocopiers and laser printers use electrostatics; lightning conductors protect buildings; capacitors in cameras, radios and power supplies store and release charge.",
  },
  principles: [
    {
      kind: "law",
      title: "Coulomb's law",
      statement: "F = kq1q2/r²; k = 9 × 10⁹ N m²/C².",
    },
    {
      kind: "formula",
      title: "Electric field",
      statement: "E = F/q (N/C); E = kQ/r² for a point charge.",
    },
    {
      kind: "definition",
      title: "Capacitance",
      statement: "C = Q/V, measured in farads; charge stored per volt.",
    },
  ],
  questions: [
    q1(
      "kcphys2-b-electro-01",
      "foundation",
      "Like electric charges:",
      mcq(
        [
          "attract each other",
          "repel each other",
          "neutralise each other",
          "merge together",
        ],
        1,
      ),
      "Repel each other",
      [
        "Like charges repel; unlike attract.",
        "Fundamental rule of electrostatics.",
      ],
    ),
    q1(
      "kcphys2-b-electro-02",
      "foundation",
      "Unlike electric charges:",
      mcq(["repel", "attract", "ignore each other", "destroy each other"], 1),
      "Attract",
      ["Positive attracts negative.", "Opposite charges attract."],
    ),
    q1(
      "kcphys2-b-electro-03",
      "foundation",
      "The SI unit of electric charge is the:",
      mcq(["ampere", "volt", "coulomb", "farad"], 2),
      "Coulomb",
      [
        "Charge measured in coulombs (C).",
        "1 C = charge passing in 1 s at 1 A.",
      ],
    ),
    q1(
      "kcphys2-b-electro-04",
      "foundation",
      "Charging by friction involves:",
      mcq(
        [
          "sharing charge by touch",
          "transfer of electrons between materials",
          "inducing charge without contact",
          "earthing the object",
        ],
        1,
      ),
      "Transfer of electrons between materials",
      [
        "Friction strips electrons from one material to another.",
        "Rubbed balloon gains electrons → negative.",
      ],
    ),
    q1(
      "kcphys2-b-electro-05",
      "foundation",
      "An object becomes positively charged when it:",
      mcq(
        [
          "gains electrons",
          "loses electrons",
          "gains protons",
          "loses neutrons",
        ],
        1,
      ),
      "Loses electrons",
      [
        "Positive charge = electron deficit.",
        "Charge is carried by electrons in everyday charging.",
      ],
    ),
    q1(
      "kcphys2-b-electro-06",
      "foundation",
      "Coulomb's law for the force between two point charges is:",
      mcq(["F = kq1q2/r", "F = kq1q2/r²", "F = q1q2r²/k", "F = kr²/q1q2"], 1),
      "F = kq1q2/r²",
      ["Inverse-square law with k = 9 × 10⁹.", "Recall Coulomb's law."],
    ),
    q1(
      "kcphys2-b-electro-07",
      "foundation",
      "The electric field strength E is defined as:",
      mcq(
        [
          "charge per unit area",
          "force per unit charge",
          "voltage per unit length only",
          "current per unit time",
        ],
        1,
      ),
      "Force per unit charge",
      [
        "E = F/q in N/C.",
        "Field tells how strong the force on a test charge would be.",
      ],
    ),
    q1(
      "kcphys2-b-electro-08",
      "foundation",
      "The capacitance of a capacitor is defined as:",
      mcq(
        [
          "charge stored",
          "charge per volt (Q/V)",
          "voltage across plates",
          "current through it",
        ],
        1,
      ),
      "Charge per volt (Q/V)",
      ["C = Q/V in farads.", "Capacitance measures charge storage capacity."],
    ),
    q1(
      "kcphys2-b-electro-09",
      "foundation",
      "The SI unit of capacitance is the:",
      mcq(["coulomb", "farad", "volt", "ohm"], 1),
      "Farad",
      ["1 F = 1 C/V.", "Capacitance unit."],
    ),
    q1(
      "kcphys2-b-electro-10",
      "standard",
      "Two charges of +2 μC each are 0.6 m apart. The force between them is (k = 9 × 10⁹):",
      num(0.1, "N"),
      "0.1 N (repulsive)",
      [
        "F = 9e9 × (2e-6)² / 0.36 = 9e9 × 4e-12/0.36 = 0.036/0.36 = 0.1 N.",
        "Coulomb's law; like charges repel.",
      ],
    ),
    q1(
      "kcphys2-b-electro-11",
      "standard",
      "If the separation between two point charges is doubled, the force between them becomes:",
      mcq(["half", "one quarter", "double", "unchanged"], 1),
      "One quarter",
      ["F ∝ 1/r² — doubling r quarters F.", "Inverse-square dependence."],
    ),
    q1(
      "kcphys2-b-electro-12",
      "standard",
      "A charge of +3 μC experiences a force of 0.6 N in an electric field. The field strength is:",
      num(200000, "N/C"),
      "2 × 10⁵ N/C",
      ["E = F/q = 0.6/(3×10⁻⁶) = 0.2×10⁶ = 2×10⁵ N/C.", "E = F/q."],
    ),
    q1(
      "kcphys2-b-electro-13",
      "standard",
      "Charging by induction differs from charging by friction because induction:",
      mcq(
        [
          "requires contact",
          "separates charge without transferring electrons to the object",
          "uses no conductors",
          "only works on insulators",
        ],
        1,
      ),
      "Separates charge without transferring electrons to the object",
      [
        "Induction redistributes charge; earthing then fixes it.",
        "No net charge transfer during induction alone.",
      ],
    ),
    q1(
      "kcphys2-b-electro-14",
      "standard",
      "A gold-leaf electroscope diverges when its cap is touched by a positively charged rod because:",
      mcq(
        [
          "the leaves gain electrons",
          "like charges on the leaves repel each other",
          "the cap becomes neutral",
          "air pushes the leaves apart",
        ],
        1,
      ),
      "Like charges on the leaves repel each other",
      [
        "Same-sign charge on both leaves → repulsion → divergence.",
        "Electroscope detects charge sign.",
      ],
    ),
    q1(
      "kcphys2-b-electro-15",
      "standard",
      "A negatively charged balloon sticks to a wall because:",
      mcq(
        [
          "the wall is charged positively",
          "it induces opposite charge on the wall's surface",
          "vacuum pulls it",
          "the balloon is heavy",
        ],
        1,
      ),
      "It induces opposite charge on the wall's surface",
      [
        "Induction creates attraction between unlike induced charges.",
        "Balloon sticks by electrostatic induction.",
      ],
    ),
    q1(
      "kcphys2-b-electro-16",
      "standard",
      "A lightning conductor protects a building by:",
      mcq(
        [
          "attracting lightning away from the building entirely",
          "providing a low-resistance path to earth for the charge",
          "absorbing all rain",
          "generating its own charge",
        ],
        1,
      ),
      "Providing a low-resistance path to earth for the charge",
      [
        "The conductor is earthed; charge flows safely to ground.",
        "Prevents charge build-up on the structure.",
      ],
    ),
    q1(
      "kcphys2-b-electro-17",
      "standard",
      "The electric field direction is defined as the direction of the force on:",
      mcq(
        [
          "a negative test charge",
          "a positive test charge",
          "a neutron",
          "any charge regardless of sign",
        ],
        1,
      ),
      "A positive test charge",
      [
        "Field lines point in the force direction on positive charge.",
        "They point towards negative charges.",
      ],
    ),
    q1(
      "kcphys2-b-electro-18",
      "standard",
      "A capacitor stores energy in the:",
      mcq(
        [
          "magnetic field",
          "electric field between its plates",
          "wires only",
          "dielectric's colour",
        ],
        1,
      ),
      "Electric field between its plates",
      [
        "Energy is stored in the electric field across the dielectric.",
        "Capacitors store electrostatic energy.",
      ],
    ),
    q1(
      "kcphys2-b-electro-19",
      "standard",
      "Inserting a dielectric between capacitor plates:",
      mcq(
        [
          "decreases capacitance",
          "increases capacitance",
          "removes all charge",
          "doubles the voltage always",
        ],
        1,
      ),
      "Increases capacitance",
      [
        "Dielectric polarises and reduces effective field → higher C.",
        "Capacitance depends on dielectric.",
      ],
    ),
    q1(
      "kcphys2-b-electro-20",
      "advanced",
      "Two point charges of +4 μC and −2 μC are 0.2 m apart. The force between them is (k = 9 × 10⁹):",
      num(1.8, "N"),
      "1.8 N (attractive)",
      [
        "F = 9e9 × (4e-6)(2e-6)/0.04 = 9e9 × 8e-12/0.04 = 72e-3/0.04 = 1.8 N; unlike charges → attractive.",
        "Coulomb's law with magnitudes of charges.",
      ],
    ),
    q1(
      "kcphys2-b-electro-21",
      "advanced",
      "A charge Q produces an electric field E at distance r. At distance 2r, the field strength is:",
      mcq(["2E", "E/2", "E/4", "4E"], 2),
      "E/4",
      [
        "E = kQ/r² — field falls with square of distance.",
        "Doubling r quarters E.",
      ],
    ),
    q1(
      "kcphys2-b-electro-22",
      "advanced",
      "A capacitor of capacitance 20 μF is charged to 100 V. The charge stored is:",
      num(0.002, "C"),
      "0.002 C (2 mC)",
      ["Q = CV = 20×10⁻⁶ × 100 = 2×10⁻³ C.", "Q = CV."],
    ),
    q1(
      "kcphys2-b-electro-23",
      "advanced",
      "A charged object is brought near a neutral conducting sphere WITHOUT touching it, then the sphere is earthed momentarily and the earth connection removed before the object is withdrawn. The sphere ends up:",
      mcq(
        [
          "neutral",
          "charged opposite to the object",
          "charged same as the object",
          "destroyed",
        ],
        1,
      ),
      "Charged opposite to the object",
      [
        "Induction + earthing leaves the sphere with charge opposite to the inducing object.",
        "Standard induction-charging sequence.",
      ],
    ),
    q1(
      "kcphys2-b-electro-24",
      "standard",
      "The electron charge is approximately:",
      mcq(["1.6 × 10⁻¹⁹ C", "1.6 × 10⁻¹⁶ C", "3 × 10⁸ C", "9 × 10⁹ C"], 0),
      "1.6 × 10⁻¹⁹ C",
      [
        "Elementary charge e = 1.6 × 10⁻¹⁹ C; charge is quantised.",
        "Recall the value.",
      ],
    ),
    q1(
      "kcphys2-b-electro-25",
      "advanced",
      "Three capacitors of 2 μF each are connected in parallel. The equivalent capacitance is:",
      num(6, "μF"),
      "6 μF",
      [
        "Parallel capacitances add: 2 + 2 + 2 = 6 μF.",
        "C_parallel = C1 + C2 + C3.",
      ],
    ),
    q1(
      "kcphys2-b-electro-26",
      "standard",
      "A gold-leaf electroscope leaves diverge MORE when:",
      mcq(
        [
          "the charge is smaller",
          "a larger like charge is applied",
          "the cap is earthed",
          "the leaves are wet",
        ],
        1,
      ),
      "A larger like charge is applied",
      [
        "More same-sign charge → stronger repulsion → wider divergence.",
        "Divergence angle measures charge.",
      ],
    ),
    q1(
      "kcphys2-b-electro-27",
      "advanced",
      "A point charge of +5 μC is placed at the centre of a hollow conducting sphere. The field inside the sphere's material is:",
      mcq(
        [
          "maximum",
          "zero inside the conductor material",
          "same as outside",
          "infinite",
        ],
        1,
      ),
      "Zero inside the conductor material",
      [
        "Electrostatic shielding: field inside a conductor is zero.",
        "Charge resides on the outer surface.",
      ],
    ),
    q1(
      "kcphys2-b-electro-28",
      "standard",
      "Which device stores electric charge for later release, as in a camera flash?",
      mcq(["resistor", "capacitor", "diode only", "fuse"], 1),
      "Capacitor",
      [
        "Capacitors charge slowly and discharge quickly — ideal for flashes.",
        "Charge storage device.",
      ],
    ),
    q1(
      "kcphys2-b-electro-29",
      "advanced",
      "The force between two charges is F when they are 1 m apart. When brought to 0.5 m apart, the force becomes:",
      text(["4F", "4 times F", "four times greater", "4F repulsive"]),
      "4F (four times greater)",
      ["F ∝ 1/r² → halving r quadruples F.", "Inverse-square law."],
    ),
    q1(
      "kcphys2-b-electro-30",
      "foundation",
      "Charge is:",
      mcq(
        [
          "created by rubbing",
          "conserved — it can be transferred but not created or destroyed",
          "only positive",
          "a form of mass",
        ],
        1,
      ),
      "Conserved — it can be transferred but not created or destroyed",
      [
        "Total charge in an isolated system is constant.",
        "Rubbing only transfers charge.",
      ],
    ),
  ],
});

const dcCircuits = makeConcept({
  slug: "dc-circuits",
  title: "D.C. circuits",
  summary:
    "Apply Ohm's law, analyse series and parallel circuits, and understand cells, e.m.f. and internal resistance.",
  lesson: {
    objectives: [
      "State and apply Ohm's law V = IR",
      "Analyse series and parallel circuits for resistance, current and voltage",
      "Distinguish e.m.f. from terminal p.d. and explain internal resistance",
      "Use ammeters, voltmeters and calculate electrical energy",
    ],
    explanation: [
      "Ohm's law states that current I through a conductor is directly proportional to the potential difference V across it, provided temperature is constant: V = IR. Resistance R has units of ohms (Ω). A resistor's V-I graph is a straight line through the origin for an ohmic conductor; non-ohmic components (bulbs, diodes, thermistors) have curved graphs.",
      "In a series circuit the same current flows through every component; total resistance R = R1 + R2 + ... and voltages add to the supply. In a parallel circuit each branch has the same voltage; total resistance is given by 1/R = 1/R1 + 1/R2 + ... (always less than the smallest branch resistance) and currents add.",
      "A cell has an electromotive force (e.m.f.) E — the energy per coulomb supplied when no current flows — and internal resistance r. When current I flows, some e.m.f. is lost across r, so terminal p.d. V = E − Ir. Cells in series add e.m.f.s; identical cells in parallel increase current capacity but not e.m.f.",
      "An ammeter measures current and is connected in series with low resistance; a voltmeter measures p.d. and is connected in parallel with high resistance. Electrical energy E = VIt (joules) or in kWh for billing; power P = VI = I²R = V²/R.",
    ],
    keyFacts: [
      {
        title: "Ohm's law",
        statement: "V = IR; unit of resistance = ohm (Ω).",
      },
      {
        title: "Series",
        statement: "Same current; R_total = R1 + R2; voltages add.",
      },
      {
        title: "Parallel",
        statement: "Same voltage; 1/R = 1/R1 + 1/R2; currents add.",
      },
      {
        title: "Cell",
        statement: "V_terminal = E − Ir; e.m.f. is the no-load voltage.",
      },
      {
        title: "Power and energy",
        statement: "P = VI = I²R = V²/R; E = Pt = VIt.",
      },
    ],
    workedExample: {
      problem:
        "Two resistors of 2 Ω and 3 Ω are connected in series across a 10 V supply. Find the current and the p.d. across each resistor.",
      steps: [
        "R_total = 5 Ω; I = V/R = 10/5 = 2 A (same through both).",
        "V1 = IR1 = 2 × 2 = 4 V; V2 = IR2 = 2 × 3 = 6 V; check 4 + 6 = 10 V.",
      ],
      answer: "I = 2 A; 4 V and 6 V.",
    },
    commonMistakes: [
      "Adding resistances for parallel circuits instead of adding reciprocals",
      "Thinking current splits evenly between parallel branches regardless of resistance",
      "Confusing e.m.f. with terminal p.d. — they differ by Ir",
      "Connecting an ammeter in parallel (it would short the component)",
    ],
    realLifeLink:
      "Car headlamps and Christmas lights use parallel circuits so each bulb gets full voltage; cells in torches are in series for higher e.m.f.; fuses and circuit breakers protect circuits.",
  },
  principles: [
    {
      kind: "law",
      title: "Ohm's law",
      statement: "V = IR for an ohmic conductor at constant temperature.",
    },
    {
      kind: "formula",
      title: "Series and parallel resistance",
      statement: "Series: R = R1 + R2; parallel: 1/R = 1/R1 + 1/R2.",
    },
    {
      kind: "formula",
      title: "Cell with internal resistance",
      statement: "V_terminal = E − Ir; I = E/(R + r).",
    },
  ],
  questions: [
    q1(
      "kcphys2-b-dc-01",
      "foundation",
      "Ohm's law states that:",
      mcq(["V = I/R", "V = IR", "I = VR", "R = VI"], 1),
      "V = IR",
      ["Voltage = current × resistance.", "Recall Ohm's law."],
    ),
    q1(
      "kcphys2-b-dc-02",
      "foundation",
      "The SI unit of resistance is the:",
      mcq(["volt", "ampere", "ohm", "watt"], 2),
      "Ohm",
      ["Resistance measured in ohms (Ω).", "1 Ω = 1 V/A."],
    ),
    q1(
      "kcphys2-b-dc-03",
      "foundation",
      "A resistor of 4 Ω carries a current of 3 A. The p.d. across it is:",
      num(12, "V"),
      "12 V",
      ["V = IR = 3 × 4 = 12 V.", "Apply Ohm's law."],
    ),
    q1(
      "kcphys2-b-dc-04",
      "foundation",
      "In a series circuit, the current:",
      mcq(
        [
          "divides between components",
          "is the same through every component",
          "is zero in the middle",
          "depends on resistance only",
        ],
        1,
      ),
      "Is the same through every component",
      [
        "Series = single path → same current everywhere.",
        "Charge flow is conserved.",
      ],
    ),
    q1(
      "kcphys2-b-dc-05",
      "foundation",
      "In a parallel circuit, the voltage across each branch:",
      mcq(
        [
          "is shared equally",
          "equals the supply voltage",
          "is zero in some branches",
          "depends on branch length",
        ],
        1,
      ),
      "Equals the supply voltage",
      [
        "Parallel branches connect directly across the supply.",
        "Each branch sees full p.d.",
      ],
    ),
    q1(
      "kcphys2-b-dc-06",
      "foundation",
      "The total resistance of two resistors in series is:",
      mcq(["R1R2/(R1+R2)", "R1 + R2", "R1/R2", "(R1+R2)/2"], 1),
      "R1 + R2",
      ["Series resistances add.", "Total is greater than either."],
    ),
    q1(
      "kcphys2-b-dc-07",
      "foundation",
      "An ammeter is always connected:",
      mcq(
        [
          "in parallel with the component",
          "in series with the component",
          "across the supply only",
          "in place of the switch",
        ],
        1,
      ),
      "In series with the component",
      [
        "Ammeter measures current — must be in the current path.",
        "Low resistance so it doesn't affect the circuit.",
      ],
    ),
    q1(
      "kcphys2-b-dc-08",
      "foundation",
      "A voltmeter is connected:",
      mcq(
        [
          "in series",
          "in parallel with very high resistance",
          "directly across the ammeter",
          "in series with a fuse only",
        ],
        1,
      ),
      "In parallel with very high resistance",
      [
        "Voltmeter measures p.d. — connected across the component with high resistance to draw little current.",
        "Parallel connection required.",
      ],
    ),
    q1(
      "kcphys2-b-dc-09",
      "standard",
      "Two resistors of 2 Ω and 3 Ω are in series across 10 V. The current is:",
      num(2, "A"),
      "2 A",
      ["R = 5 Ω; I = 10/5 = 2 A.", "Series: add resistances, then V/R."],
    ),
    q1(
      "kcphys2-b-dc-10",
      "standard",
      "For the circuit in Q09, the p.d. across the 3 Ω resistor is:",
      num(6, "V"),
      "6 V",
      ["V = IR = 2 × 3 = 6 V.", "P.d. proportional to resistance in series."],
    ),
    q1(
      "kcphys2-b-dc-11",
      "standard",
      "Two resistors of 6 Ω and 3 Ω are in parallel across 12 V. The total resistance is:",
      num(2, "Ω"),
      "2 Ω",
      [
        "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → R = 2 Ω.",
        "Reciprocal sum for parallel.",
      ],
    ),
    q1(
      "kcphys2-b-dc-12",
      "standard",
      "For the parallel circuit in Q11, the current through the 3 Ω branch is:",
      num(4, "A"),
      "4 A",
      [
        "V = 12 V across branch; I = 12/3 = 4 A.",
        "Branch current = supply voltage ÷ branch resistance.",
      ],
    ),
    q1(
      "kcphys2-b-dc-13",
      "standard",
      "Three 4.5 V cells are connected in series. The total e.m.f. is:",
      num(13.5, "V"),
      "13.5 V",
      [
        "E.m.f.s add in series: 3 × 4.5 = 13.5 V.",
        "Series cells add voltages.",
      ],
    ),
    q1(
      "kcphys2-b-dc-14",
      "standard",
      "A cell of e.m.f. 6 V and internal resistance 1 Ω is connected to a 2 Ω resistor. The current is:",
      num(2, "A"),
      "2 A",
      [
        "I = E/(R+r) = 6/(2+1) = 2 A.",
        "Total resistance includes internal resistance.",
      ],
    ),
    q1(
      "kcphys2-b-dc-15",
      "standard",
      "For the cell in Q14, the terminal p.d. is:",
      num(4, "V"),
      "4 V",
      ["V = E − Ir = 6 − (2×1) = 4 V.", "Terminal p.d. = e.m.f. − lost volts."],
    ),
    q1(
      "kcphys2-b-dc-16",
      "standard",
      "The e.m.f. of a cell is best defined as:",
      mcq(
        [
          "the p.d. when current flows",
          "the energy per coulomb supplied by the cell",
          "the internal resistance",
          "the current it produces",
        ],
        1,
      ),
      "The energy per coulomb supplied by the cell",
      [
        "E.m.f. = total energy per coulomb; terminal p.d. is less when current flows.",
        "E in volts = J/C.",
      ],
    ),
    q1(
      "kcphys2-b-dc-17",
      "standard",
      "Two identical 1.5 V cells are connected in parallel. The combination's e.m.f. is:",
      num(1.5, "V"),
      "1.5 V",
      [
        "Parallel cells keep the same e.m.f.; current capacity increases.",
        "Only series adds e.m.f.",
      ],
    ),
    q1(
      "kcphys2-b-dc-18",
      "standard",
      "A 12 V, 60 W bulb draws a current of:",
      num(5, "A"),
      "5 A",
      ["I = P/V = 60/12 = 5 A.", "Power = voltage × current."],
    ),
    q1(
      "kcphys2-b-dc-19",
      "standard",
      "The resistance of the bulb in Q18 is:",
      num(2.4, "Ω"),
      "2.4 Ω",
      [
        "R = V/I = 12/5 = 2.4 Ω (or P/I² = 60/25 = 2.4).",
        "Ohm's law rearranged.",
      ],
    ),
    q1(
      "kcphys2-b-dc-20",
      "standard",
      "A 100 W bulb used for 10 hours consumes energy of:",
      num(1, "kWh"),
      "1 kWh",
      ["E = Pt = 0.1 kW × 10 h = 1 kWh = 3.6 MJ.", "Energy = power × time."],
    ),
    q1(
      "kcphys2-b-dc-21",
      "advanced",
      "Three resistors of 6 Ω, 6 Ω and 3 Ω are connected in parallel. The equivalent resistance is:",
      num(1.5, "Ω"),
      "1.5 Ω",
      [
        "1/R = 1/6 + 1/6 + 1/3 = 1/6 + 1/6 + 2/6 = 4/6 = 2/3 → R = 1.5 Ω.",
        "Reciprocal sum.",
      ],
    ),
    q1(
      "kcphys2-b-dc-22",
      "advanced",
      "A cell of e.m.f. 12 V and internal resistance 0.5 Ω supplies a 5.5 Ω load. The terminal p.d. is:",
      num(11, "V"),
      "11 V",
      [
        "I = 12/(5.5+0.5) = 2 A; V = 12 − 2×0.5 = 11 V (or IR = 2×5.5).",
        "Terminal p.d. = IR across the load.",
      ],
    ),
    q1(
      "kcphys2-b-dc-23",
      "advanced",
      "In a series circuit of two bulbs, one bulb glows brighter than the other. This means:",
      mcq(
        [
          "the brighter bulb has lower resistance",
          "the brighter bulb has higher resistance (same current → larger V = IR)",
          "current is not the same",
          "the dimmer bulb is broken",
        ],
        1,
      ),
      "The brighter bulb has higher resistance (same current → larger V = IR)",
      [
        "Same I in series; P = I²R so larger R dissipates more power.",
        "Brightness ∝ power.",
      ],
    ),
    q1(
      "kcphys2-b-dc-24",
      "advanced",
      "A fuse protects a circuit by:",
      mcq(
        [
          "increasing the voltage",
          "melting and breaking the circuit when current exceeds a safe value",
          "storing charge",
          "reducing resistance",
        ],
        1,
      ),
      "Melting and breaking the circuit when current exceeds a safe value",
      [
        "Fuse wire melts on excessive current → circuit opens.",
        "Overcurrent protection.",
      ],
    ),
    q1(
      "kcphys2-b-dc-25",
      "standard",
      "Two 8 Ω resistors in parallel have an equivalent resistance of:",
      num(4, "Ω"),
      "4 Ω",
      [
        "1/R = 1/8 + 1/8 = 1/4 → R = 4 Ω.",
        "Identical parallel resistors: R/n.",
      ],
    ),
    q1(
      "kcphys2-b-dc-26",
      "advanced",
      "A 6 V battery of negligible internal resistance is connected to two bulbs in parallel, each of resistance 12 Ω. The total current drawn is:",
      num(1, "A"),
      "1 A",
      [
        "Each branch: 6/12 = 0.5 A; total = 1 A (or R_eq = 6 Ω → 6/6 = 1 A).",
        "Parallel currents add.",
      ],
    ),
    q1(
      "kcphys2-b-dc-27",
      "standard",
      "The p.d. across a 5 Ω resistor carrying 2 A is:",
      num(10, "V"),
      "10 V",
      ["V = IR = 2 × 5 = 10 V.", "Ohm's law."],
    ),
    q1(
      "kcphys2-b-dc-28",
      "advanced",
      "An electric kettle rated 240 V, 2000 W has a resistance of approximately:",
      num(28.8, "Ω"),
      "28.8 Ω",
      ["R = V²/P = 240²/2000 = 57600/2000 = 28.8 Ω.", "R = V²/P."],
    ),
    q1(
      "kcphys2-b-dc-29",
      "standard",
      "In a series circuit the p.d. across each resistor is:",
      mcq(
        [
          "equal to the supply",
          "proportional to its resistance",
          "zero",
          "random",
        ],
        1,
      ),
      "Proportional to its resistance",
      ["Same I → V = IR ∝ R.", "Larger R drops more voltage."],
    ),
    q1(
      "kcphys2-b-dc-30",
      "advanced",
      "A voltmeter reads the p.d. across a component. If the voltmeter's resistance is LOW compared with the component, it will:",
      mcq(
        [
          "read accurately",
          "draw significant current and give a false reading",
          "measure current instead",
          "break the circuit",
        ],
        1,
      ),
      "Draw significant current and give a false reading",
      [
        "Ideal voltmeter has infinite resistance; low resistance diverts current.",
        "Measurement affects the circuit.",
      ],
    ),
    q1(
      "kcphys2-b-dc-31",
      "standard",
      "Three cells each of e.m.f. 2 V are connected in series aiding. The total e.m.f. is:",
      num(6, "V"),
      "6 V",
      ["2 + 2 + 2 = 6 V.", "Series e.m.f.s add."],
    ),
    q1(
      "kcphys2-b-dc-32",
      "advanced",
      "A battery has e.m.f. 9 V and internal resistance 0.2 Ω. When a 1.8 Ω resistor is connected, the terminal p.d. is:",
      num(8.1, "V"),
      "8.1 V",
      [
        "I = 9/(1.8+0.2) = 4.5 A; V = E − Ir = 9 − 4.5×0.2 = 9 − 0.9 = 8.1 V.",
        "V = IR_load = 4.5 × 1.8 = 8.1 V.",
      ],
    ),
  ],
});

const electromagnetism = makeConcept({
  slug: "electromagnetism",
  title: "Electromagnetism",
  summary:
    "Describe magnetic fields of currents, Fleming's rules, electromagnetic induction, generators, motors and transformers.",
  lesson: {
    objectives: [
      "Describe the magnetic field around currents and solenoids",
      "Apply Fleming's left-hand and right-hand rules",
      "Explain electromagnetic induction, generators and Lenz's law",
      "Describe transformers and the motor effect",
    ],
    explanation: [
      "A current-carrying conductor produces a magnetic field — shown by Oersted's experiment. The field around a straight wire is circular; around a solenoid it is uniform inside, like a bar magnet, with poles determined by the direction of current (right-hand grip rule). An electromagnet is a solenoid with an iron core — strength increases with more turns, higher current or an iron core.",
      "Fleming's left-hand rule gives the direction of the force on a current-carrying conductor in a magnetic field (used in motors): First finger = Field, seCond finger = Current, thuMb = Motion/force. Fleming's right-hand rule (for generators) gives the direction of induced current: thuMb = Motion, First finger = Field, seCond finger = Current.",
      "Electromagnetic induction is the generation of an e.m.f. when a conductor cuts magnetic field lines — Faraday's law: induced e.m.f. is proportional to the rate of change of flux linkage; Lenz's law: the induced current opposes the change producing it. This is the basis of AC generators (rotating coil in a field) and transformers (mutual induction between primary and secondary coils).",
      "A transformer steps voltage up or down: Vp/Vs = Np/Ns (ideal transformer, same frequency). Step-up transformers raise voltage for long-distance transmission (lower current → less power loss); step-down transformers reduce voltage for safe use. A DC motor uses the motor effect — current-carrying coil in a magnetic field experiences a force; the split-ring commutator reverses current every half-turn to keep the coil rotating.",
    ],
    keyFacts: [
      {
        title: "Oersted effect",
        statement: "Current produces a magnetic field around the conductor.",
      },
      {
        title: "Solenoid",
        statement:
          "Uniform field inside; strength ∝ turns × current; iron core boosts it.",
      },
      {
        title: "Fleming's rules",
        statement:
          "Left hand = motor (force); right hand = generator (induced current).",
      },
      {
        title: "Faraday & Lenz",
        statement:
          "Induced e.m.f. ∝ rate of flux change; induced current opposes the change.",
      },
      {
        title: "Transformer",
        statement: "Vp/Vs = Np/Ns; step-up raises voltage for transmission.",
      },
    ],
    workedExample: {
      problem:
        "A transformer has 5000 turns on the primary and 250 turns on the secondary. If the primary is connected to 240 V, what is the secondary voltage?",
      steps: ["Vs = Vp × Ns/Np = 240 × 250/5000 = 240/20 = 12 V."],
      answer: "12 V (step-down transformer).",
    },
    commonMistakes: [
      "Confusing Fleming's left-hand (motor) and right-hand (generator) rules",
      "Thinking transformers work with d.c. — they need changing flux (a.c.)",
      "Forgetting Lenz's law — induced effects always oppose the change",
      "Thinking stronger electromagnets need bigger current only — turns and core matter too",
    ],
    realLifeLink:
      "Generators in power stations produce a.c.; transformers step voltage to 400 kV for transmission then down to 240 V; electric motors drive fans, drills and trains; induction cooktops heat pots without flames.",
  },
  principles: [
    {
      kind: "law",
      title: "Electromagnetic induction",
      statement:
        "Induced e.m.f. is proportional to the rate of change of magnetic flux linkage; direction opposes the change (Lenz's law).",
    },
    {
      kind: "formula",
      title: "Transformer ratio",
      statement: "Vp/Vs = Np/Ns for an ideal transformer.",
    },
    {
      kind: "principle",
      title: "Motor effect",
      statement:
        "A current-carrying conductor in a magnetic field experiences a force — used in d.c. motors.",
    },
  ],
  questions: [
    q1(
      "kcphys2-b-em-01",
      "foundation",
      "Oersted's experiment showed that:",
      mcq(
        [
          "magnets can produce current",
          "a current-carrying conductor produces a magnetic field",
          "all metals are magnetic",
          "electricity travels in straight lines only",
        ],
        1,
      ),
      "A current-carrying conductor produces a magnetic field",
      [
        "Compass needle deflects near a current wire.",
        "Electricity and magnetism are linked.",
      ],
    ),
    q1(
      "kcphys2-b-em-02",
      "foundation",
      "The magnetic field inside a solenoid is:",
      mcq(
        ["zero", "uniform and strong", "random", "maximum at the ends only"],
        1,
      ),
      "Uniform and strong",
      [
        "Solenoid field inside is approximately uniform like a bar magnet.",
        "Used in electromagnets and relays.",
      ],
    ),
    q1(
      "kcphys2-b-em-03",
      "foundation",
      "An electromagnet's strength is increased by:",
      mcq(
        [
          "using fewer turns",
          "more turns, higher current or an iron core",
          "removing the core",
          "using d.c. only — never a.c.",
        ],
        1,
      ),
      "More turns, higher current or an iron core",
      [
        "Strength ∝ turns × current; iron core concentrates flux.",
        "Three ways to boost an electromagnet.",
      ],
    ),
    q1(
      "kcphys2-b-em-04",
      "foundation",
      "Fleming's left-hand rule is used to find the direction of:",
      mcq(
        [
          "induced current",
          "force on a current-carrying conductor",
          "magnetic field lines",
          "electric field",
        ],
        1,
      ),
      "Force on a current-carrying conductor",
      [
        "Left hand = motor effect (force).",
        "First finger Field, seCond finger Current, thuMb Motion.",
      ],
    ),
    q1(
      "kcphys2-b-em-05",
      "foundation",
      "Fleming's right-hand rule is used to find the direction of:",
      mcq(
        [
          "force in a motor",
          "induced current in a generator",
          "current in a wire",
          "voltage drop",
        ],
        1,
      ),
      "Induced current in a generator",
      [
        "Right hand = generator (induced current).",
        "Thumb Motion, First finger Field, seCond finger Current.",
      ],
    ),
    q1(
      "kcphys2-b-em-06",
      "foundation",
      "Electromagnetic induction is the production of an e.m.f. by:",
      mcq(
        [
          "heating a wire",
          "changing the magnetic flux linking a circuit",
          "connecting two batteries",
          "rubbing two insulators",
        ],
        1,
      ),
      "Changing the magnetic flux linking a circuit",
      [
        "Faraday's law — changing flux induces e.m.f.",
        "Relative motion between magnet and coil works.",
      ],
    ),
    q1(
      "kcphys2-b-em-07",
      "foundation",
      "Lenz's law states that the induced current:",
      mcq(
        [
          "flows in the same direction as the change",
          "opposes the change producing it",
          "is always zero",
          "depends only on resistance",
        ],
        1,
      ),
      "Opposes the change producing it",
      [
        "Induced effects resist the change (energy conservation).",
        "Direction given by right-hand rule + Lenz.",
      ],
    ),
    q1(
      "kcphys2-b-em-08",
      "foundation",
      "A transformer works on the principle of:",
      mcq(
        [
          "Ohm's law",
          "mutual electromagnetic induction",
          "Coulomb's law",
          "Pascal's principle",
        ],
        1,
      ),
      "Mutual electromagnetic induction",
      [
        "Changing current in primary induces e.m.f. in secondary.",
        "Needs a.c. to work.",
      ],
    ),
    q1(
      "kcphys2-b-em-09",
      "standard",
      "A transformer has Np = 5000 and Ns = 250 turns. With 240 V on the primary, the secondary voltage is:",
      num(12, "V"),
      "12 V",
      [
        "Vs = Vp × Ns/Np = 240 × 250/5000 = 12 V.",
        "Transformer ratio Vp/Vs = Np/Ns.",
      ],
    ),
    q1(
      "kcphys2-b-em-10",
      "standard",
      "A step-up transformer is used in power transmission because it:",
      mcq(
        [
          "reduces current so less energy is lost as heat",
          "increases current",
          "stores charge",
          "converts d.c. to a.c.",
        ],
        0,
      ),
      "Reduces current so less energy is lost as heat",
      [
        "Higher V → lower I for same power → less I²R loss in cables.",
        "Step-up for transmission, step-down for use.",
      ],
    ),
    q1(
      "kcphys2-b-em-11",
      "standard",
      "The commutator in a d.c. motor:",
      mcq(
        [
          "stores energy",
          "reverses the current in the coil every half turn to keep it rotating",
          "increases the voltage",
          "measures current",
        ],
        1,
      ),
      "Reverses the current in the coil every half turn to keep it rotating",
      [
        "Split-ring commutator reverses current → force direction maintained.",
        "Essential for continuous rotation.",
      ],
    ),
    q1(
      "kcphys2-b-em-12",
      "standard",
      "A simple a.c. generator produces electricity by:",
      mcq(
        [
          "heating a coil",
          "rotating a coil in a magnetic field so flux linkage changes",
          "connecting two cells",
          "charging a capacitor",
        ],
        1,
      ),
      "Rotating a coil in a magnetic field so flux linkage changes",
      [
        "Rotation changes flux → induced e.m.f. (Faraday).",
        "Slip rings give a.c. output.",
      ],
    ),
    q1(
      "kcphys2-b-em-13",
      "standard",
      "The magnetic field around a straight current-carrying wire is:",
      mcq(
        [
          "straight lines radiating out",
          "concentric circles around the wire",
          "a uniform field",
          "zero",
        ],
        1,
      ),
      "Concentric circles around the wire",
      [
        "Right-hand grip rule: thumb along current, fingers curl with field.",
        "Field strength falls with distance.",
      ],
    ),
    q1(
      "kcphys2-b-em-14",
      "standard",
      "To increase the induced e.m.f. in a generator, one can:",
      mcq(
        [
          "spin slower",
          "spin faster, use more turns or stronger magnets",
          "remove the magnet",
          "use thicker insulation only",
        ],
        1,
      ),
      "Spin faster, use more turns or stronger magnets",
      [
        "Induced e.m.f. ∝ rate of flux change and number of turns.",
        "Faraday's law.",
      ],
    ),
    q1(
      "kcphys2-b-em-15",
      "standard",
      "A step-down transformer has:",
      mcq(
        [
          "more primary than secondary turns",
          "more secondary than primary turns",
          "equal turns only",
          "no secondary",
        ],
        0,
      ),
      "More primary than secondary turns",
      [
        "Vs = Vp × Ns/Np; Ns < Np → lower voltage.",
        "Step-down reduces voltage.",
      ],
    ),
    q1(
      "kcphys2-b-em-16",
      "standard",
      "A transformer cannot work on d.c. supply because:",
      mcq(
        [
          "d.c. is too strong",
          "a steady current produces no changing flux, so no e.m.f. is induced",
          "transformers need heat",
          "d.c. has no frequency",
        ],
        1,
      ),
      "A steady current produces no changing flux, so no e.m.f. is induced",
      [
        "Induction needs changing flux — d.c. gives constant flux.",
        "Transformers require a.c.",
      ],
    ),
    q1(
      "kcphys2-b-em-17",
      "advanced",
      "A transformer steps 240 V down to 24 V. If the primary has 2000 turns, the secondary has:",
      num(200, "turns"),
      "200 turns",
      [
        "Ns = Np × Vs/Vp = 2000 × 24/240 = 200 turns.",
        "Ratio from Vp/Vs = Np/Ns.",
      ],
    ),
    q1(
      "kcphys2-b-em-18",
      "advanced",
      "In an ideal transformer, if primary current is 5 A at 240 V and secondary voltage is 12 V, the secondary current is approximately:",
      num(100, "A"),
      "100 A",
      [
        "Power conserved: VpIp = VsIs → 240×5 = 12×Is → Is = 100 A.",
        "Ideal transformer: input power = output power.",
      ],
    ),
    q1(
      "kcphys2-b-em-19",
      "advanced",
      "The force on a current-carrying conductor in a magnetic field is maximum when the current is:",
      mcq(
        [
          "parallel to the field",
          "perpendicular to the field",
          "zero",
          "alternating only",
        ],
        1,
      ),
      "Perpendicular to the field",
      [
        "F = BIL sinθ; maximum at θ = 90°.",
        "Motor effect strongest when current ⊥ field.",
      ],
    ),
    q1(
      "kcphys2-b-em-20",
      "advanced",
      "Lenz's law is a consequence of:",
      mcq(
        [
          "Ohm's law",
          "conservation of energy",
          "Coulomb's law",
          "Pascal's principle",
        ],
        1,
      ),
      "Conservation of energy",
      [
        "Induced current opposes the change so mechanical work is needed → energy conserved.",
        "Lenz's law follows from energy conservation.",
      ],
    ),
    q1(
      "kcphys2-b-em-21",
      "standard",
      "The poles of an electromagnet are determined by:",
      mcq(
        [
          "the colour of the wire",
          "the direction of current in the solenoid",
          "the weight of the core",
          "room temperature",
        ],
        1,
      ),
      "The direction of current in the solenoid",
      [
        "Reversing current swaps the poles.",
        "Right-hand grip rule gives pole direction.",
      ],
    ),
    q1(
      "kcphys2-b-em-22",
      "advanced",
      "Moving a magnet quickly into a coil induces a larger e.m.f. than moving it slowly because:",
      mcq(
        [
          "the magnet heats up",
          "the rate of change of flux linkage is greater",
          "the coil expands",
          "resistance drops",
        ],
        1,
      ),
      "The rate of change of flux linkage is greater",
      [
        "Induced e.m.f. ∝ rate of flux change (Faraday).",
        "Faster motion → faster change.",
      ],
    ),
    q1(
      "kcphys2-b-em-23",
      "standard",
      "An electric bell uses an electromagnet to:",
      mcq(
        [
          "generate high voltage",
          "rapidly attract and release an armature that strikes the bell",
          "store charge",
          "measure temperature",
        ],
        1,
      ),
      "Rapidly attract and release an armature that strikes the bell",
      [
        "Electromagnet pulls armature; contact breaks circuit; repeats.",
        "Classic electromagnet application.",
      ],
    ),
    q1(
      "kcphys2-b-em-24",
      "advanced",
      "A coil of 100 turns rotates at 50 rev/s in a field producing maximum flux 0.002 Wb per turn. The peak induced e.m.f. is approximately:",
      num(62.8, "V", 0.1),
      "≈ 62.8 V",
      [
        "ε = N × dΦ/dt ≈ N × Φ × 2πf = 100 × 0.002 × 2π × 50 ≈ 62.8 V (peak e.m.f. for sinusoidal output).",
        "Faraday's law with rate of flux change.",
      ],
    ),
    q1(
      "kcphys2-b-em-25",
      "standard",
      "The magnetic field lines around a bar magnet:",
      mcq(
        [
          "run from south to north outside the magnet",
          "run from north to south outside the magnet",
          "are straight parallel lines",
          "do not exist",
        ],
        1,
      ),
      "Run from north to south outside the magnet",
      [
        "Outside the magnet, field lines go N → S; inside S → N.",
        "Field lines form closed loops.",
      ],
    ),
    q1(
      "kcphys2-b-em-26",
      "advanced",
      "In a d.c. motor, if the current direction in the coil is reversed while the field stays the same, the coil will:",
      mcq(
        [
          "spin faster",
          "reverse its direction of rotation",
          "stop permanently",
          "produce a.c.",
        ],
        1,
      ),
      "Reverse its direction of rotation",
      [
        "Force direction reverses with current (left-hand rule).",
        "Motor reverses with current direction.",
      ],
    ),
    q1(
      "kcphys2-b-em-27",
      "standard",
      "The soft-iron core of an electromagnet is used because it:",
      mcq(
        [
          "is a permanent magnet",
          "concentrates the magnetic field and loses magnetism when current stops",
          "conducts heat",
          "is cheap plastic",
        ],
        1,
      ),
      "Concentrates the magnetic field and loses magnetism when current stops",
      [
        "Soft iron has high permeability and low retentivity.",
        "Temporary magnet — ideal for electromagnets.",
      ],
    ),
    q1(
      "kcphys2-b-em-28",
      "advanced",
      "A transformer is labelled '240 V → 12 V, 500 turns primary'. For an ideal transformer the secondary turns should be:",
      num(25, "turns"),
      "25 turns",
      ["Ns = 500 × 12/240 = 500/20 = 25 turns.", "Ns/Np = Vs/Vp."],
    ),
  ],
});

const wavesDeeper = makeConcept({
  slug: "waves-reflection-refraction-diffraction",
  title: "Reflection, refraction, diffraction and interference",
  summary:
    "Apply the laws of reflection and refraction, explain diffraction and introduce interference of waves.",
  lesson: {
    objectives: [
      "State the laws of reflection and apply them to plane surfaces",
      "Describe refraction, Snell's law, refractive index and critical angle",
      "Explain diffraction and its dependence on aperture and wavelength",
      "Describe interference qualitatively and introduce path difference",
    ],
    explanation: [
      "Reflection follows two laws: the angle of incidence equals the angle of reflection (both measured from the normal), and incident ray, reflected ray and normal all lie in the same plane. Plane mirrors produce virtual, upright images the same size as the object, laterally inverted, with image distance = object distance.",
      "Refraction is the change in direction of a wave as it passes from one medium to another of different density. The refractive index n = c/v (ratio of speed in vacuum to speed in medium); Snell's law: n1 sin θ1 = n2 sin θ2. Waves bend TOWARDS the normal entering a denser medium (higher n) and AWAY from the normal entering a less dense medium. At a boundary there is also partial reflection and, when going to a less dense medium, possible total internal reflection beyond the critical angle sin c = 1/n — used in optical fibres.",
      "Diffraction is the spreading of a wave as it passes through an aperture or around an obstacle. It is significant when the gap size is comparable to the wavelength; sound diffracts noticeably around doorways (λ ~ 1 m) while light (λ ~ 10⁻⁷ m) hardly diffracts through everyday gaps — which is why light casts sharp shadows.",
      "Interference occurs when coherent waves (same frequency, constant phase relationship) superpose: where crests meet crests the disturbance adds (constructive interference, bright fringes); where crest meets trough they cancel (destructive interference, dark fringes). Young's double-slit experiment demonstrates this — fringe spacing increases with wavelength and slit separation decreases.",
    ],
    keyFacts: [
      {
        title: "Laws of reflection",
        statement:
          "Angle of incidence = angle of reflection; all in one plane with the normal.",
      },
      {
        title: "Refraction",
        statement:
          "Bending at boundary; n = c/v; Snell's law n1 sinθ1 = n2 sinθ2.",
      },
      {
        title: "Critical angle",
        statement: "sin c = 1/n; beyond it, total internal reflection.",
      },
      {
        title: "Diffraction",
        statement:
          "Spreading through aperture; significant when gap ≈ wavelength.",
      },
      {
        title: "Interference",
        statement:
          "Coherent waves superpose; path difference decides bright/dark fringes.",
      },
    ],
    workedExample: {
      problem:
        "Light travels from air (n1 = 1.0) into glass of refractive index 1.5 at an angle of incidence of 30°. Calculate the angle of refraction.",
      steps: [
        "n1 sin θ1 = n2 sin θ2 → sin θ2 = (1.0 × sin 30°)/1.5 = 0.5/1.5 = 0.333.",
        "θ2 = sin⁻¹(0.333) ≈ 19.5° — the ray bends towards the normal.",
      ],
      answer: "≈ 19.5°.",
    },
    commonMistakes: [
      "Measuring angles from the surface instead of the normal",
      "Thinking light speeds up entering glass — it slows down",
      "Believing diffraction only occurs in water — it happens in all waves",
      "Confusing interference (needs coherent sources) with simple superposition",
    ],
    realLifeLink:
      "Mirrors and periscopes use reflection; lenses and fibre optics use refraction and total internal reflection; hearing around corners is diffraction; soap films and CD colours are interference.",
  },
  principles: [
    {
      kind: "law",
      title: "Laws of reflection",
      statement:
        "Angle of incidence equals angle of reflection; coplanar with the normal.",
    },
    {
      kind: "law",
      title: "Snell's law",
      statement: "n1 sin θ1 = n2 sin θ2; n = c/v.",
    },
    {
      kind: "principle",
      title: "Diffraction and interference",
      statement:
        "Waves spread through apertures comparable to their wavelength; coherent waves superpose to give interference fringes.",
    },
  ],
  questions: [
    q1(
      "kcphys2-b-waves-01",
      "foundation",
      "The law of reflection states that the angle of incidence:",
      mcq(
        [
          "is twice the angle of reflection",
          "equals the angle of reflection",
          "is half the angle of reflection",
          "is unrelated to reflection",
        ],
        1,
      ),
      "Equals the angle of reflection",
      ["Both angles measured from the normal.", "First law of reflection."],
    ),
    q1(
      "kcphys2-b-waves-02",
      "foundation",
      "Angles of incidence and reflection are measured from:",
      mcq(
        [
          "the mirror surface",
          "the normal",
          "the incident ray",
          "the reflected ray",
        ],
        1,
      ),
      "The normal",
      [
        "The normal is perpendicular to the reflecting surface.",
        "Angles are always from the normal.",
      ],
    ),
    q1(
      "kcphys2-b-waves-03",
      "foundation",
      "Refraction is the:",
      mcq(
        [
          "bouncing back of a wave",
          "change in direction of a wave passing into a different medium",
          "spreading of a wave",
          "canceling of waves",
        ],
        1,
      ),
      "Change in direction of a wave passing into a different medium",
      [
        "Refraction occurs at boundaries between media.",
        "Caused by change in wave speed.",
      ],
    ),
    q1(
      "kcphys2-b-waves-04",
      "foundation",
      "Diffraction is the:",
      mcq(
        [
          "bending of waves at boundaries",
          "spreading of waves as they pass through an aperture or around an obstacle",
          "reflection of waves",
          "absorption of waves",
        ],
        1,
      ),
      "Spreading of waves as they pass through an aperture or around an obstacle",
      [
        "All waves diffract; effect largest when gap ≈ wavelength.",
        "Definition of diffraction.",
      ],
    ),
    q1(
      "kcphys2-b-waves-05",
      "foundation",
      "Interference occurs when:",
      mcq(
        [
          "a single wave travels",
          "two or more coherent waves superpose",
          "waves are absorbed",
          "sound is very loud",
        ],
        1,
      ),
      "Two or more coherent waves superpose",
      [
        "Coherent sources needed for stable interference.",
        "Superposition principle.",
      ],
    ),
    q1(
      "kcphys2-b-waves-06",
      "foundation",
      "The refractive index n of a medium is:",
      mcq(["n = v/c", "n = c/v", "n = λf", "n = 1/f"], 1),
      "n = c/v",
      [
        "n = speed in vacuum ÷ speed in medium.",
        "Denser medium → larger n, slower wave.",
      ],
    ),
    q1(
      "kcphys2-b-waves-07",
      "foundation",
      "Total internal reflection occurs when light travels:",
      mcq(
        [
          "from air into glass",
          "from a denser to a less dense medium beyond the critical angle",
          "parallel to the surface",
          "through a mirror",
        ],
        1,
      ),
      "From a denser to a less dense medium beyond the critical angle",
      [
        "Requires going to less dense medium + angle > critical.",
        "Basis of optical fibres.",
      ],
    ),
    q1(
      "kcphys2-b-waves-08",
      "standard",
      "Snell's law is:",
      mcq(
        [
          "n1 cos θ1 = n2 cos θ2",
          "n1 sin θ1 = n2 sin θ2",
          "n1/θ1 = n2/θ2",
          "sin θ1/sin θ2 = n1/n2",
        ],
        1,
      ),
      "n1 sin θ1 = n2 sin θ2",
      [
        "Refractive indices times sines of angles are equal.",
        "Snell's law of refraction.",
      ],
    ),
    q1(
      "kcphys2-b-waves-09",
      "standard",
      "Light passes from air (n = 1) into water (n = 4/3) at 30° incidence. sin θ2 = (1 × sin 30°)/(4/3) = 0.375. The angle of refraction is approximately:",
      num(22, "°", 1),
      "≈ 22°",
      ["θ2 = sin⁻¹(0.375) ≈ 22.0°.", "Snell's law; ray bends towards normal."],
    ),
    q1(
      "kcphys2-b-waves-10",
      "standard",
      "A wave of frequency 5 Hz travels at 10 m/s. Its wavelength is:",
      num(2, "m"),
      "2 m",
      ["λ = v/f = 10/5 = 2 m.", "Wave equation v = fλ."],
    ),
    q1(
      "kcphys2-b-waves-11",
      "standard",
      "Sound diffracts around a doorway much more noticeably than light because:",
      mcq(
        [
          "sound is louder",
          "sound's wavelength is comparable to the doorway width while light's is tiny",
          "light cannot diffract",
          "doorways absorb light",
        ],
        1,
      ),
      "Sound's wavelength is comparable to the doorway width while light's is tiny",
      [
        "Diffraction is significant when aperture ≈ wavelength.",
        "λ_sound ~ metres; λ_light ~ 10⁻⁷ m.",
      ],
    ),
    q1(
      "kcphys2-b-waves-12",
      "standard",
      "A plane mirror produces an image that is:",
      mcq(
        [
          "real and inverted",
          "virtual, upright and the same size as the object",
          "smaller than the object",
          "on the same side as the object",
        ],
        1,
      ),
      "Virtual, upright and the same size as the object",
      [
        "Plane mirror: virtual, upright, same size, laterally inverted.",
        "Image distance = object distance.",
      ],
    ),
    q1(
      "kcphys2-b-waves-13",
      "standard",
      "An object is 3 m in front of a plane mirror. The image is:",
      mcq(
        [
          "3 m behind the mirror",
          "6 m behind the mirror",
          "1.5 m behind the mirror",
          "3 m in front",
        ],
        0,
      ),
      "3 m behind the mirror",
      [
        "Image distance equals object distance, on the other side.",
        "Plane mirror property.",
      ],
    ),
    q1(
      "kcphys2-b-waves-14",
      "standard",
      "When light enters a denser medium (higher n) it bends:",
      mcq(
        [
          "away from the normal",
          "towards the normal",
          "not at all",
          "back into the first medium",
        ],
        1,
      ),
      "Towards the normal",
      [
        "Slower speed in denser medium → bends towards normal.",
        "Verify with a pool's apparent depth.",
      ],
    ),
    q1(
      "kcphys2-b-waves-15",
      "standard",
      "The critical angle for a medium of refractive index 1.5 is:",
      num(41.8, "°", 0.5),
      "≈ 41.8°",
      [
        "sin c = 1/n = 1/1.5 = 0.667 → c = sin⁻¹(0.667) ≈ 41.8°.",
        "Critical angle formula.",
      ],
    ),
    q1(
      "kcphys2-b-waves-16",
      "standard",
      "Optical fibres work by:",
      mcq(
        [
          "refraction only",
          "total internal reflection",
          "diffraction of light",
          "interference of colours",
        ],
        1,
      ),
      "Total internal reflection",
      [
        "Light trapped inside the fibre by repeated TIR.",
        "Used in endoscopes and telecoms.",
      ],
    ),
    q1(
      "kcphys2-b-waves-17",
      "advanced",
      "Light of wavelength 600 nm passes through a slit of width 0.5 mm. The ratio of slit width to wavelength is approximately:",
      num(833, undefined, 5),
      "≈ 833",
      [
        "0.5 mm = 5×10⁻⁴ m; λ = 600 nm = 6×10⁻⁷ m; ratio = 5×10⁻⁴/6×10⁻⁷ ≈ 833.",
        "Diffraction significant only when ratio ~1; here slit >> λ.",
      ],
    ),
    q1(
      "kcphys2-b-waves-18",
      "advanced",
      "Two coherent sources produce bright fringes where the path difference is:",
      mcq(["λ/2", "λ (one whole wavelength)", "λ/4", "zero always"], 1),
      "λ (one whole wavelength)",
      [
        "Constructive interference: path difference = whole number of wavelengths.",
        "Destructive: odd half-wavelengths.",
      ],
    ),
    q1(
      "kcphys2-b-waves-19",
      "advanced",
      "In Young's double-slit experiment, the fringe spacing increases when:",
      mcq(
        [
          "the slits are closer together",
          "the wavelength decreases",
          "the screen moves closer",
          "the slits widen",
        ],
        0,
      ),
      "The slits are closer together",
      [
        "Fringe spacing ∝ λL/d — smaller slit separation d → wider fringes.",
        "Double-slit fringe formula.",
      ],
    ),
    q1(
      "kcphys2-b-waves-20",
      "advanced",
      "A ray of light strikes a mirror at 40° to the normal. The angle between the incident and reflected rays is:",
      num(80, "°"),
      "80°",
      [
        "Angle of reflection = 40°; angle between rays = 40 + 40 = 80°.",
        "Both angles measured from the normal.",
      ],
    ),
    q1(
      "kcphys2-b-waves-21",
      "standard",
      "When a wave enters a medium where it slows down, its frequency:",
      mcq(["decreases", "stays the same", "increases", "becomes zero"], 1),
      "Stays the same",
      [
        "Frequency is set by the source; only speed and wavelength change.",
        "v = fλ → λ changes instead.",
      ],
    ),
    q1(
      "kcphys2-b-waves-22",
      "standard",
      "A wave slows down on entering a denser medium. Its wavelength in that medium:",
      mcq(["increases", "decreases", "stays the same", "doubles"], 1),
      "Decreases",
      [
        "f constant, v decreases → λ = v/f decreases.",
        "Wave speed and wavelength change together.",
      ],
    ),
    q1(
      "kcphys2-b-waves-23",
      "standard",
      "The refractive index of diamond is about 2.4 and that of water about 1.33. Light travels slowest in:",
      mcq(["water", "diamond", "air", "both equally"], 1),
      "Diamond",
      [
        "n = c/v — larger n means slower light.",
        "Diamond's sparkle comes from high n.",
      ],
    ),
    q1(
      "kcphys2-b-waves-24",
      "advanced",
      "Two sources are coherent if they have:",
      mcq(
        [
          "the same amplitude only",
          "the same frequency and a constant phase relationship",
          "different frequencies",
          "no phase relation",
        ],
        1,
      ),
      "The same frequency and a constant phase relationship",
      [
        "Coherence is required for stable interference patterns.",
        "Definition of coherent sources.",
      ],
    ),
    q1(
      "kcphys2-b-waves-25",
      "advanced",
      "Destructive interference (dark fringe) occurs where path difference is:",
      mcq(
        [
          "a whole number of wavelengths",
          "an odd number of half wavelengths",
          "zero",
          "a whole number of metres",
        ],
        1,
      ),
      "An odd number of half wavelengths",
      ["Crest meets trough → cancellation.", "Path difference = (m + ½)λ."],
    ),
    q1(
      "kcphys2-b-waves-26",
      "standard",
      "Sound waves bend around a building corner mainly by:",
      mcq(["refraction", "diffraction", "reflection", "interference only"], 1),
      "Diffraction",
      [
        "Sound wavelength ~ building-feature size → noticeable spreading.",
        "Why we hear around corners.",
      ],
    ),
    q1(
      "kcphys2-b-waves-27",
      "advanced",
      "The speed of light in a medium of refractive index 1.5 is approximately (c = 3 × 10⁸ m/s):",
      num(200000000, "m/s"),
      "2 × 10⁸ m/s",
      ["v = c/n = 3×10⁸/1.5 = 2×10⁸ m/s.", "n = c/v → v = c/n."],
    ),
    q1(
      "kcphys2-b-waves-28",
      "standard",
      "A periscope uses:",
      mcq(
        [
          "refraction",
          "two plane mirrors at 45°",
          "diffraction",
          "interference",
        ],
        1,
      ),
      "Two plane mirrors at 45°",
      [
        "Reflection through two mirrors redirects the view.",
        "Submarine and tank periscopes.",
      ],
    ),
    q1(
      "kcphys2-b-waves-29",
      "advanced",
      "In a ripple tank, light bends towards the deep (faster) region because:",
      mcq(
        [
          "waves always slow in deep water",
          "the wave speed changes, causing refraction",
          "gravity pushes waves",
          "the deep region absorbs waves",
        ],
        1,
      ),
      "The wave speed changes, causing refraction",
      [
        "Refraction results from speed change between regions.",
        "Same principle as light refraction.",
      ],
    ),
    q1(
      "kcphys2-b-waves-30",
      "standard",
      "The image in a plane mirror is laterally inverted, meaning:",
      mcq(
        [
          "it is upside down",
          "left and right appear swapped relative to the object",
          "it is smaller",
          "it is behind the observer",
        ],
        1,
      ),
      "Left and right appear swapped relative to the object",
      [
        "Text in mirrors reads backwards — lateral inversion.",
        "Image is actually front-to-back reversed.",
      ],
    ),
  ],
});

export const kcsePhysF2ExpandB: StrandSeed[] = [
  {
    slug: "circular-motion",
    title: "Circular Motion",
    subStrands: [
      {
        slug: "uniform-circular-motion",
        title: "Uniform circular motion",
        description:
          "Centripetal force, speed, period and applications of circular motion.",
        concepts: [circularMotion],
      },
    ],
  },
  {
    slug: "electricity-magnetism",
    title: "Electricity and Magnetism",
    subStrands: [
      {
        slug: "electrostatics",
        title: "Electrostatics",
        description: "Charges, electric fields, Coulomb's law and capacitors.",
        concepts: [electrostatics, dcCircuits],
      },
      {
        slug: "electromagnetism",
        title: "Electromagnetism",
        description:
          "Magnetic fields of currents, induction, motors, generators and transformers.",
        concepts: [electromagnetism],
      },
    ],
  },
  {
    slug: "waves",
    title: "Waves",
    subStrands: [
      {
        slug: "wave-behaviour",
        title: "Wave behaviour",
        description:
          "Reflection, refraction, diffraction and interference of waves.",
        concepts: [wavesDeeper],
      },
    ],
  },
];
