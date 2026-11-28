import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Physics expansion strand A.
 * Covers deeper topics not in form3.ts:
 * electrostatics (Coulomb's law, electric fields, potential, capacitors),
 * D.C. circuits (internal resistance, Kirchhoff's laws, potentiometer,
 * Wheatstone bridge) and electromagnetic induction (Faraday/Lenz,
 * generators, transformers, AC). Question keys prefixed "kcphys3-a-". */

/* ------------------------------------------------------------------ */
/* Coulomb's law and electric fields                                    */
/* ------------------------------------------------------------------ */

const coulombElectricFields = makeConcept({
  slug: "coulomb-law-electric-fields",
  title: "Coulomb's law and electric fields",
  summary:
    "Apply Coulomb's law to calculate forces between charges, and describe electric field strength, field lines and their patterns around point charges.",
  lesson: {
    objectives: [
      "State Coulomb's law and apply it quantitatively",
      "Define electric field strength and electric field lines",
      "Describe the electric field pattern around point charges and conductors",
    ],
    explanation: [
      "Coulomb's law gives the force between two point charges: F = k q1 q2 / r², where k = 9 × 10⁹ N m² C⁻² and r is the separation. Like charges repel and unlike charges attract. The force is inversely proportional to the square of the distance — doubling the distance reduces the force to one quarter.",
      "Electric field strength E at a point is the force per unit positive charge placed there: E = F/q, measured in N C⁻¹ (equivalently V m⁻¹). For a point charge Q, E = kQ/r² and the field points away from a positive charge and towards a negative charge. A uniform field exists between parallel plates, where E = V/d.",
      "Field lines are an imaginary representation of the field: they start on positive charges and end on negative charges, never cross, and their density indicates field strength. Inside a charged conductor the field is zero, and excess charge resides on the outer surface.",
      "Quantities of charge are multiples of the electron charge e = 1.6 × 10⁻¹⁹ C. Electric forces are vastly stronger than gravitational forces between the same particles — for an electron and proton the electric attraction is about 10³⁹ times the gravitational attraction.",
    ],
    keyFacts: [
      {
        title: "Coulomb's law",
        statement:
          "F = k q1 q2 / r², k = 9 × 10⁹ N m² C⁻²; like charges repel.",
      },
      {
        title: "Electric field strength",
        statement: "E = F/q = kQ/r²; unit N C⁻¹ or V m⁻¹.",
      },
      {
        title: "Uniform field",
        statement:
          "Between parallel plates E = V/d, directed from + to − plate.",
      },
      {
        title: "Field lines",
        statement: "Start on +, end on −, never cross; density shows strength.",
      },
      {
        title: "Inside conductor",
        statement:
          "Electric field inside a charged conductor is zero; charge sits on the surface.",
      },
    ],
    workedExample: {
      problem:
        "Two charges of 2 μC and 3 μC are 3 cm apart in air. Calculate the force between them.",
      steps: [
        "Convert units: q1 = 2 × 10⁻⁶ C, q2 = 3 × 10⁻⁶ C, r = 0.03 m.",
        "F = (9 × 10⁹)(2 × 10⁻⁶)(3 × 10⁻⁶)/(0.03)² = (54 × 10⁻³)/(9 × 10⁻⁴).",
        "F = 60 N, repulsive.",
      ],
      answer: "F = 60 N (repulsive).",
    },
    commonMistakes: [
      "Forgetting to convert cm to metres or μC to coulombs before substituting",
      "Thinking force is proportional to distance rather than inversely proportional to its square",
      "Assuming field lines can cross — they cannot",
      "Believing the field inside a charged conductor is non-zero",
    ],
    realLifeLink:
      "Photocopiers and inkjet printers use electrostatic attraction and repulsion to place toner or ink droplets precisely on paper.",
  },
  principles: [
    {
      kind: "law",
      title: "Coulomb's law",
      statement:
        "The force between two point charges is F = k q1 q2 / r², directed along the line joining them; like charges repel.",
    },
    {
      kind: "formula",
      title: "Electric field strength",
      statement:
        "E = F/q; for a point charge E = kQ/r²; between parallel plates E = V/d.",
    },
    {
      kind: "property",
      title: "Field inside conductor",
      statement:
        "The electric field inside a charged conductor is zero and excess charge resides on its outer surface.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-coulomb-01",
      "foundation",
      "State Coulomb's law for the force between two point charges.",
      text([
        "F = k q1 q2 / r^2",
        "force equals k times product of charges over square of distance",
        "F is proportional to q1 q2 and inversely proportional to r squared",
      ]),
      "F = k q1 q2 / r², where k = 9 × 10⁹ N m² C⁻²",
      [
        "Force depends on the product of charges and the inverse square of separation.",
        "State the formula and the constant.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-02",
      "foundation",
      "When two unlike point charges are brought near each other, they:",
      mcq(
        [
          "repel each other",
          "attract each other",
          "do not interact",
          "neutralise each other",
        ],
        1,
      ),
      "Attract each other",
      [
        "Unlike charges attract; like charges repel.",
        "Apply the rule of charge interaction.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-03",
      "foundation",
      "The SI unit of electric charge is the:",
      mcq(["ampere", "volt", "coulomb", "ohm"], 2),
      "Coulomb",
      [
        "Charge is measured in coulombs (C).",
        "Recall SI units of electrical quantities.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-04",
      "foundation",
      "Electric field strength at a point is defined as:",
      text([
        "force per unit positive charge",
        "the force experienced by a unit positive charge placed at the point",
        "F/q",
      ]),
      "Force per unit positive charge at the point (E = F/q)",
      [
        "E is defined as force on a unit positive test charge.",
        "Quote the definition and unit.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-05",
      "foundation",
      "Electric field lines:",
      mcq(
        [
          "start on negative charges and end on positive charges",
          "can cross each other at right angles",
          "are closer together where the field is weaker",
          "start on positive charges and end on negative charges",
        ],
        3,
      ),
      "Start on positive charges and end on negative charges",
      [
        "Field direction is the direction of force on a positive charge.",
        "Lines never cross; density shows strength.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-06",
      "foundation",
      "The electric field inside a charged conducting sphere is:",
      mcq(
        [
          "maximum at the centre",
          "equal to that at the surface",
          "zero",
          "half the surface value",
        ],
        2,
      ),
      "Zero",
      [
        "Charges reside on the outer surface and the interior field cancels to zero.",
        "Property of conductors in electrostatics.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-07",
      "foundation",
      "The SI unit of electric field strength is:",
      mcq(
        [
          "newton per coulomb",
          "volt per metre",
          "both of the above",
          "joule per coulomb",
        ],
        2,
      ),
      "Both N C⁻¹ and V m⁻¹",
      [
        "E = F/q gives N C⁻¹; E = V/d gives V m⁻¹ — they are equivalent.",
        "Two equivalent expressions for the unit.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-08",
      "foundation",
      "The direction of the electric field at a point is the direction of the force on:",
      mcq(
        [
          "a negative test charge",
          "a positive test charge",
          "a neutral particle",
          "either charge",
        ],
        1,
      ),
      "A positive test charge",
      [
        "Field direction is defined for a positive charge.",
        "Negative charges feel the opposite force.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-09",
      "foundation",
      "The charge on a single electron is approximately:",
      mcq(["1.6 × 10⁻¹⁹ C", "1.6 × 10⁻¹⁰ C", "9.0 × 10⁹ C", "1.6 × 10¹⁹ C"], 0),
      "1.6 × 10⁻¹⁹ C",
      [
        "e = 1.6 × 10⁻¹⁹ C, negative for an electron.",
        "Fundamental charge constant.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-10",
      "standard",
      "Two charges of 2 μC and 3 μC are placed 3 cm apart in air. Calculate the force between them.",
      num(60, "N"),
      "F = 60 N (repulsive)",
      [
        "F = (9 × 10⁹)(2 × 10⁻⁶)(3 × 10⁻⁶)/(0.03)² = 0.054 / 9 × 10⁻⁴ = 60 N.",
        "Apply Coulomb's law with SI units; like charges repel.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-11",
      "standard",
      "A point charge of 4 μC is 2 m from a test point in air. Calculate the electric field strength there.",
      num(9000, "N/C"),
      "E = 9 × 10³ N C⁻¹",
      [
        "E = kQ/r² = (9 × 10⁹)(4 × 10⁻⁶)/(2²) = 36 × 10³ / 4 = 9 × 10³ N C⁻¹.",
        "Use E = kQ/r² for a point charge.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-12",
      "standard",
      "A charge of 2 μC experiences a force of 1 mN in an electric field. Calculate the field strength.",
      num(500, "N/C"),
      "E = 500 N C⁻¹",
      ["E = F/q = (1 × 10⁻³)/(2 × 10⁻⁶) = 500 N C⁻¹.", "E = F/q rearranged."],
    ),
    q1(
      "kcphys3-a-coulomb-13",
      "standard",
      "Two identical point charges are separated by a distance r and experience a force F. If the separation is doubled, the new force is:",
      mcq(["F", "F/2", "F/4", "4F"], 2),
      "F/4",
      [
        "F ∝ 1/r², so doubling r divides force by 4.",
        "Inverse square relationship.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-14",
      "standard",
      "If each of two charges is doubled while their separation also doubles, the force between them:",
      mcq(["quadruples", "doubles", "stays the same", "halves"], 2),
      "Stays the same",
      [
        "F ∝ q1 q2 / r²: charges give ×4, distance squared gives ÷4 — net unchanged.",
        "Track both changes.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-15",
      "standard",
      "A charge of 3.2 × 10⁻¹⁹ C contains how many electrons?",
      num(2),
      "2 electrons",
      [
        "Number = 3.2 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ = 2.",
        "Divide total charge by electron charge.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-16",
      "standard",
      "A positively charged rod is brought near the cap of a gold-leaf electroscope. The leaves diverge because:",
      mcq(
        [
          "charge is created on the leaves",
          "like charges on the leaves repel each other",
          "the rod attracts all the charge",
          "the leaves become magnetised",
        ],
        1,
      ),
      "Like charges on the leaves repel each other",
      [
        "Induction drives like charge onto the leaves, which then repel.",
        "Electroscope demonstrates charge repulsion.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-17",
      "standard",
      "A neutral metal sphere is earthed while held near a positively charged rod. After the earth connection is removed and the rod taken away, the sphere will be:",
      mcq(
        ["positively charged", "negatively charged", "neutral", "magnetised"],
        1,
      ),
      "Negatively charged",
      [
        "Earth supplies electrons attracted by the positive rod; removing the rod leaves excess negative charge.",
        "Induction followed by earthing leaves induced charge.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-18",
      "standard",
      "The electric field strength between two parallel plates 5 mm apart with a p.d. of 300 V is:",
      num(60000, "V/m"),
      "E = 6 × 10⁴ V m⁻¹",
      [
        "E = V/d = 300 / 0.005 = 6 × 10⁴ V m⁻¹.",
        "Uniform field between parallel plates.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-19",
      "standard",
      "Two field lines of an electric field can never cross because:",
      text([
        "at a crossing point the field would have two directions at once",
        "the field direction at a point must be unique",
        "a charge cannot have two field directions",
      ]),
      "A field line represents the direction of force; two directions at one point is impossible",
      [
        "Field direction at any point is single-valued.",
        "Explain why field lines never intersect.",
      ],
    ),
    bq({
      key: "kcphys3-a-coulomb-20",
      difficulty: "advanced",
      prompt:
        "Two point charges of +3 μC and −3 μC are 4 cm apart. (a) Calculate the magnitude of the force between them. (b) State whether the force is attractive or repulsive and explain why.",
      answer: num(50.6, "N", 0.1),
      finalAnswer: "F ≈ 50.6 N, attractive",
      steps: [
        [
          "F = (9 × 10⁹)(3 × 10⁻⁶)(3 × 10⁻⁶)/(0.04)² = (81 × 10⁻³)/(1.6 × 10⁻³) = 50.6 N.",
          "Apply Coulomb's law in SI units.",
          "M1",
        ],
        [
          "The charges are unlike, so the force is attractive — the field lines run from + to −.",
          "Sign of charges determines direction.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-a-coulomb-21",
      "advanced",
      "At the midpoint between two equal positive point charges, the resultant electric field is:",
      mcq(
        [
          "maximum and directed towards either charge",
          "zero",
          "maximum and directed away from both charges",
          "equal to the field due to one charge",
        ],
        1,
      ),
      "Zero",
      [
        "The two field contributions are equal in magnitude and opposite in direction at the midpoint.",
        "Vector superposition of fields.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-22",
      "advanced",
      "For an electron–proton pair, the ratio of electric force to gravitational force is approximately:",
      mcq(["about 1", "about 10³", "about 10¹⁹", "about 10³⁹"], 3),
      "About 10³⁹",
      [
        "Electric forces between elementary particles are enormously stronger than gravity.",
        "Compare Coulomb and Newtonian gravitational forces.",
      ],
    ),
    q1(
      "kcphys3-a-coulomb-23",
      "advanced",
      "A small charged pith ball suspended between two parallel plates of a capacitor hangs at an angle. This demonstrates that:",
      mcq(
        [
          "gravity is stronger than electric force",
          "the electric field between the plates is uniform",
          "the ball carries no charge",
          "the plates must be magnetic",
        ],
        1,
      ),
      "The electric field between the plates is uniform",
      [
        "A uniform field exerts a constant horizontal force, so the ball settles at a steady angle against gravity.",
        "Balance of electric and gravitational forces.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Electric potential and capacitors                                    */
/* ------------------------------------------------------------------ */

const potentialCapacitors = makeConcept({
  slug: "electric-potential-capacitors",
  title: "Electric potential and capacitors",
  summary:
    "Define electric potential and potential difference, calculate potential energy, and describe capacitors, capacitance and stored energy.",
  lesson: {
    objectives: [
      "Define electric potential and potential difference",
      "Relate potential to work done and field strength",
      "Explain capacitance, charge storage and energy in capacitors",
      "Analyse capacitors in series and parallel",
    ],
    explanation: [
      "Electric potential V at a point is the work done per unit positive charge in bringing a small positive charge from infinity to that point: V = W/Q. Potential difference (p.d.) is the difference in potential between two points — it is what drives current. The volt is one joule per coulomb.",
      "For a point charge Q, potential V = kQ/r; for a uniform field, E = V/d. Equipotential surfaces are surfaces of equal potential — no work is done moving along them, and they are always perpendicular to field lines.",
      "A capacitor stores charge and energy in an electric field between two conductors separated by a dielectric. Capacitance C = Q/V, measured in farads (F); practical capacitors are in microfarads (μF). Capacitance increases with plate area and dielectric constant, and decreases with plate separation.",
      "Energy stored in a charged capacitor: E = ½ QV = ½ CV² = Q²/(2C). Capacitors in parallel add (C = C1 + C2); in series use 1/C = 1/C1 + 1/C2. Applications include camera flash units, smoothing circuits in power supplies and timing circuits.",
    ],
    keyFacts: [
      {
        title: "Potential",
        statement:
          "V = W/Q — work per unit charge brought from infinity; unit volt (J C⁻¹).",
      },
      {
        title: "Point charge potential",
        statement: "V = kQ/r — falls with distance from the charge.",
      },
      {
        title: "Capacitance",
        statement: "C = Q/V; unit farad (F); stores charge at a given p.d.",
      },
      {
        title: "Stored energy",
        statement: "E = ½ QV = ½ CV² = Q²/(2C).",
      },
      {
        title: "Capacitor combinations",
        statement: "Parallel: C = C1 + C2. Series: 1/C = 1/C1 + 1/C2.",
      },
    ],
    workedExample: {
      problem:
        "A capacitor of capacitance 10 μF is charged to a p.d. of 200 V. Calculate the energy stored.",
      steps: [
        "E = ½ C V² = ½ × (10 × 10⁻⁶) × (200)².",
        "E = ½ × 10⁻⁵ × 4 × 10⁴ = 0.2 J.",
      ],
      answer: "Energy stored = 0.2 J.",
    },
    commonMistakes: [
      "Confusing potential (V) with potential difference — potential is measured from infinity",
      "Forgetting to square the voltage in E = ½ CV²",
      "Adding capacitances in series as if in parallel",
      "Thinking a capacitor stores current — it stores charge and energy",
    ],
    realLifeLink:
      "A camera flash stores energy in a capacitor and releases it in a burst; the capacitor recharges between shots.",
  },
  principles: [
    {
      kind: "formula",
      title: "Potential and capacitance",
      statement:
        "V = W/Q; for a point charge V = kQ/r; C = Q/V; energy E = ½ CV² = Q²/(2C).",
    },
    {
      kind: "principle",
      title: "Equipotential surfaces",
      statement:
        "Surfaces of equal potential; no work is done moving a charge along them; perpendicular to field lines.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-potential-01",
      "foundation",
      "Electric potential at a point is defined as:",
      text([
        "work done per unit positive charge brought from infinity",
        "energy per unit charge at the point",
        "W/Q from infinity",
      ]),
      "Work done per unit positive charge in bringing it from infinity to the point",
      [
        "Potential is defined relative to infinity.",
        "Quote the definition and the volt unit.",
      ],
    ),
    q1(
      "kcphys3-a-potential-02",
      "foundation",
      "The SI unit of electric potential is the:",
      mcq(["coulomb", "volt", "farad", "ampere"], 1),
      "Volt",
      [
        "1 volt = 1 joule per coulomb.",
        "Recall units of potential and capacitance.",
      ],
    ),
    q1(
      "kcphys3-a-potential-03",
      "foundation",
      "Capacitance is defined as:",
      text([
        "charge stored per unit potential difference",
        "C = Q/V",
        "ratio of charge to p.d.",
      ]),
      "Charge stored per unit potential difference (C = Q/V)",
      [
        "Capacitance measures how much charge a capacitor holds per volt.",
        "State the definition and unit farad.",
      ],
    ),
    q1(
      "kcphys3-a-potential-04",
      "foundation",
      "The SI unit of capacitance is the:",
      mcq(["volt", "farad", "coulomb", "ohm"], 1),
      "Farad",
      [
        "Capacitance is measured in farads (F); practical values are μF.",
        "Recall the unit.",
      ],
    ),
    q1(
      "kcphys3-a-potential-05",
      "foundation",
      "An equipotential surface is a surface on which:",
      mcq(
        [
          "the electric field is maximum",
          "the potential is the same at all points",
          "charges cannot exist",
          "current flows fastest",
        ],
        1,
      ),
      "The potential is the same at all points",
      [
        "Equipotential = equal potential everywhere on the surface.",
        "Definition.",
      ],
    ),
    q1(
      "kcphys3-a-potential-06",
      "foundation",
      "The work done in moving a charge along an equipotential surface is:",
      mcq(
        [
          "maximum",
          "zero",
          "equal to the charge times distance",
          "always negative",
        ],
        1,
      ),
      "Zero",
      ["No potential difference means no work done.", "W = QV = 0 when V = 0."],
    ),
    q1(
      "kcphys3-a-potential-07",
      "foundation",
      "A capacitor stores energy in the form of:",
      mcq(
        [
          "kinetic energy",
          "an electric field between its plates",
          "magnetic field",
          "heat in the dielectric",
        ],
        1,
      ),
      "An electric field between its plates",
      [
        "Energy is stored in the electric field in the dielectric.",
        "Recall energy storage mechanism.",
      ],
    ),
    q1(
      "kcphys3-a-potential-08",
      "foundation",
      "Inserting a dielectric between the plates of a capacitor:",
      mcq(
        [
          "decreases its capacitance",
          "increases its capacitance",
          "does not change it",
          "discharges it completely",
        ],
        1,
      ),
      "Increases its capacitance",
      [
        "Dielectric reduces the effective field, allowing more charge at the same p.d.",
        "Effect of dielectric on C.",
      ],
    ),
    q1(
      "kcphys3-a-potential-09",
      "foundation",
      "The potential at a distance r from a point charge Q is:",
      mcq(["V = kQ/r", "V = kQ/r²", "V = Q/(kr)", "V = kr/Q"], 0),
      "V = kQ/r",
      [
        "Potential falls as 1/r; field strength falls as 1/r².",
        "Distinguish V from E for a point charge.",
      ],
    ),
    q1(
      "kcphys3-a-potential-10",
      "standard",
      "A charge of 30 C gains 60 J of potential energy. Calculate the potential difference through which it moved.",
      num(2, "V"),
      "V = 2 V",
      ["V = W/Q = 60/30 = 2 V.", "Rearrange W = QV."],
    ),
    q1(
      "kcphys3-a-potential-11",
      "standard",
      "A point charge of 2 μC is 3 m from a test point in air. Calculate the electric potential there.",
      num(6000, "V"),
      "V = 6 × 10³ V",
      [
        "V = kQ/r = (9 × 10⁹)(2 × 10⁻⁶)/3 = 18 × 10³/3 = 6 × 10³ V.",
        "Apply V = kQ/r.",
      ],
    ),
    q1(
      "kcphys3-a-potential-12",
      "standard",
      "A capacitor of 4 mF holds a charge of 12 mC. Calculate the p.d. across it.",
      num(3, "V"),
      "V = 3 V",
      ["C = Q/V → V = Q/C = 12 × 10⁻³ / 4 × 10⁻³ = 3 V.", "Rearrange C = Q/V."],
    ),
    q1(
      "kcphys3-a-potential-13",
      "standard",
      "A capacitor has C = 10 μF and is charged to 200 V. Calculate the energy stored.",
      num(0.2, "J"),
      "E = 0.2 J",
      [
        "E = ½ CV² = ½ × 10 × 10⁻⁶ × (200)² = 0.2 J.",
        "Use E = ½ CV² with SI units.",
      ],
    ),
    q1(
      "kcphys3-a-potential-14",
      "standard",
      "Two capacitors of 4 μF and 12 μF are connected in parallel. The equivalent capacitance is:",
      num(16, "μF"),
      "C = 16 μF",
      ["Parallel: C = 4 + 12 = 16 μF.", "Capacitances add in parallel."],
    ),
    q1(
      "kcphys3-a-potential-15",
      "standard",
      "Two capacitors of 4 μF and 12 μF are connected in series. The equivalent capacitance is:",
      num(3, "μF"),
      "C = 3 μF",
      [
        "1/C = 1/4 + 1/12 = 4/12 = 1/3 → C = 3 μF.",
        "Series formula for capacitors.",
      ],
    ),
    q1(
      "kcphys3-a-potential-16",
      "standard",
      "The potential difference between two parallel plates 2 cm apart is 300 V. The electric field strength is:",
      num(15000, "V/m"),
      "E = 1.5 × 10⁴ V m⁻¹",
      ["E = V/d = 300/0.02 = 1.5 × 10⁴ V m⁻¹.", "Uniform field E = V/d."],
    ),
    q1(
      "kcphys3-a-potential-17",
      "standard",
      "A capacitor of 5 μF is charged to a p.d. of 100 V. The charge stored on each plate is:",
      num(500, "μC"),
      "Q = 500 μC",
      ["Q = CV = 5 × 10⁻⁶ × 100 = 5 × 10⁻⁴ C = 500 μC.", "Q = CV."],
    ),
    q1(
      "kcphys3-a-potential-18",
      "standard",
      "Which of the following increases the capacitance of a parallel-plate capacitor?",
      mcq(
        [
          "decreasing the plate area",
          "increasing the plate separation",
          "inserting a dielectric",
          "using a smaller plate area",
        ],
        2,
      ),
      "Inserting a dielectric",
      [
        "C ∝ dielectric constant × area / separation; a dielectric raises C.",
        "Recall factors affecting C.",
      ],
    ),
    q1(
      "kcphys3-a-potential-19",
      "standard",
      "A 20 μF capacitor is connected across a 50 V supply. The energy stored is:",
      num(0.025, "J"),
      "E = 2.5 × 10⁻² J",
      ["E = ½ CV² = ½ × 20 × 10⁻⁶ × 2500 = 2.5 × 10⁻² J.", "E = ½ CV²."],
    ),
    bq({
      key: "kcphys3-a-potential-20",
      difficulty: "advanced",
      prompt:
        "Two capacitors of 6 μF and 3 μF are connected in series across a 9 V supply. (a) Find the equivalent capacitance. (b) Find the charge on each capacitor. (c) Find the p.d. across the 6 μF capacitor.",
      answer: num(2, "μF"),
      finalAnswer: "C = 2 μF; Q = 18 μC; V across 6 μF = 3 V (6 V across 3 μF)",
      steps: [
        [
          "1/C = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → C_eq = 2 μF.",
          "Series combination of capacitors.",
          "M1",
        ],
        [
          "Q = C_eq V = 2 × 10⁻⁶ × 9 = 18 μC on each capacitor.",
          "Series capacitors carry equal charge.",
          "M1",
        ],
        [
          "V across 6 μF = Q/C = 18 × 10⁻⁶ / 6 × 10⁻⁶ = 3 V; remaining 6 V across the 3 μF.",
          "V = Q/C for each capacitor.",
          "A1",
        ],
      ],
      notes: ["Accept 3 V for the 6 μF capacitor; total must be 9 V."],
    }),
    q1(
      "kcphys3-a-potential-21",
      "advanced",
      "A charged capacitor is disconnected from the supply and the plate separation is increased. The stored energy:",
      mcq(["stays the same", "decreases", "increases", "becomes zero"], 2),
      "Increases",
      [
        "Charge is fixed (disconnected); C falls as separation increases; E = Q²/2C so energy rises.",
        "Charge conserved, capacitance changes.",
      ],
    ),
    q1(
      "kcphys3-a-potential-22",
      "advanced",
      "Two identical capacitors each of capacitance C are charged to the same p.d. and then connected in parallel. The total energy stored is:",
      mcq(
        [
          "the same as before",
          "twice the original total",
          "half the original total",
          "four times the original total",
        ],
        0,
      ),
      "The same as before",
      [
        "Both capacitors are already at the same V, so no charge flows on connection; combined C = 2C gives E = ½(2C)V² = CV², equal to the original total 2 × ½CV².",
        "Energy conserved — no charge redistribution.",
      ],
    ),
    q1(
      "kcphys3-a-potential-23",
      "advanced",
      "Equipotential lines around a point charge are:",
      mcq(
        [
          "straight lines radiating outwards",
          "concentric circles centred on the charge",
          "parallel straight lines",
          "spirals",
        ],
        1,
      ),
      "Concentric circles centred on the charge",
      [
        "V = kQ/r is constant on spheres of radius r — in 2D these appear as concentric circles.",
        "Potential depends only on distance from charge.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Cells, e.m.f. and internal resistance                               */
/* ------------------------------------------------------------------ */

const cellsInternalResistance = makeConcept({
  slug: "cells-internal-resistance",
  title: "Cells, e.m.f. and internal resistance",
  summary:
    "Distinguish e.m.f. from terminal p.d., define internal resistance, and calculate terminal voltage and current for cells under load.",
  lesson: {
    objectives: [
      "Distinguish e.m.f. from terminal potential difference",
      "Define internal resistance and lost volts",
      "Apply E = V + Ir to circuit calculations",
      "Explain the effect of load current on terminal p.d.",
    ],
    explanation: [
      "The e.m.f. E of a cell is the total energy per unit charge it supplies — measured in volts when no current flows (open circuit). The terminal p.d. V is the p.d. actually available at the terminals when current flows. Because some energy is dissipated inside the cell, V < E under load.",
      "Internal resistance r models the opposition inside the cell to current flow. The 'lost volts' Ir are the p.d. dropped across this internal resistance, giving the fundamental relation E = V + Ir, or V = E − Ir. When current is zero (open circuit), V = E.",
      "Maximum current is drawn when the external resistance is zero (short circuit): I_max = E/r. Terminal p.d. falls linearly as current increases. Plotting V against I gives a straight line of gradient −r and intercept E on the V-axis.",
      "Cells in series: e.m.f.s add and internal resistances add. Cells in parallel: e.m.f. stays the same but internal resistance is reduced (for identical cells r/n), so they deliver more current with less voltage drop.",
    ],
    keyFacts: [
      {
        title: "E.m.f.",
        statement:
          "Total energy per unit charge supplied by the cell; measured on open circuit.",
      },
      {
        title: "Terminal p.d.",
        statement: "V = E − Ir; always less than E when current flows.",
      },
      {
        title: "Lost volts",
        statement: "Ir — p.d. dropped across the internal resistance.",
      },
      {
        title: "Maximum current",
        statement: "I_max = E/r when external resistance is zero.",
      },
      {
        title: "V–I graph",
        statement: "Gradient = −r; intercept on V-axis = E.",
      },
    ],
    workedExample: {
      problem:
        "A cell of e.m.f. 12 V and internal resistance 0.5 Ω is connected to a 11.5 Ω resistor. Find the current and terminal p.d.",
      steps: [
        "Total resistance = 11.5 + 0.5 = 12 Ω; I = E/R = 12/12 = 1 A.",
        "Terminal p.d. V = E − Ir = 12 − (1 × 0.5) = 11.5 V.",
      ],
      answer: "I = 1 A; V = 11.5 V.",
    },
    commonMistakes: [
      "Using E instead of V when calculating power delivered to the external circuit",
      "Forgetting to include internal resistance in total circuit resistance",
      "Thinking terminal p.d. equals e.m.f. when current flows",
      "Adding only e.m.f.s for cells in parallel — internal resistance also changes",
    ],
    realLifeLink:
      "A car battery sags (terminal voltage drops) when the starter motor draws a large current — exactly the E − Ir effect.",
  },
  principles: [
    {
      kind: "formula",
      title: "Cell under load",
      statement: "E = V + Ir; V = E − Ir; I = E/(R + r); I_max = E/r.",
    },
    {
      kind: "law",
      title: "Energy conservation in a cell",
      statement:
        "The e.m.f. equals terminal p.d. plus the p.d. lost across internal resistance.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-cells-01",
      "foundation",
      "The e.m.f. of a cell is:",
      text([
        "the p.d. across its terminals when no current flows",
        "total energy per unit charge supplied by the cell",
        "the voltage lost inside the cell",
      ]),
      "Total energy per unit charge supplied by the cell, measured on open circuit",
      [
        "E.m.f. is measured with no current flowing.",
        "Distinguish e.m.f. from terminal p.d.",
      ],
    ),
    q1(
      "kcphys3-a-cells-02",
      "foundation",
      "Internal resistance of a cell is:",
      text([
        "the resistance of the connecting wires",
        "the opposition inside the cell to current flow",
        "the resistance of the external circuit",
      ]),
      "The opposition inside the cell to current flow",
      [
        "Internal resistance causes the lost volts Ir.",
        "Define internal resistance.",
      ],
    ),
    q1(
      "kcphys3-a-cells-03",
      "foundation",
      "The 'lost volts' in a cell are equal to:",
      mcq(["EI", "Ir", "I/r", "E − V"], 1),
      "Ir",
      ["Lost volts = current × internal resistance.", "Recall the term."],
    ),
    q1(
      "kcphys3-a-cells-04",
      "foundation",
      "When a cell delivers no current (open circuit), its terminal p.d. is:",
      mcq(["zero", "equal to its e.m.f.", "equal to Ir", "half the e.m.f."], 1),
      "Equal to its e.m.f.",
      ["With I = 0, V = E − Ir = E.", "Open circuit condition."],
    ),
    q1(
      "kcphys3-a-cells-05",
      "foundation",
      "The terminal p.d. of a cell under load is always:",
      mcq(
        [
          "greater than its e.m.f.",
          "equal to its e.m.f.",
          "less than its e.m.f.",
          "zero",
        ],
        2,
      ),
      "Less than its e.m.f.",
      [
        "Some e.m.f. is lost across internal resistance: V = E − Ir.",
        "Terminal p.d. drops under load.",
      ],
    ),
    q1(
      "kcphys3-a-cells-06",
      "foundation",
      "The maximum current a cell can deliver occurs when the external resistance is:",
      mcq(["very large", "equal to r", "zero", "equal to E"], 2),
      "Zero",
      ["Short circuit: I_max = E/r.", "Maximum current condition."],
    ),
    q1(
      "kcphys3-a-cells-07",
      "foundation",
      "Two identical cells connected in series have:",
      mcq(
        [
          "the same e.m.f. but doubled current capacity",
          "e.m.f.s adding and internal resistances adding",
          "half the e.m.f.",
          "zero internal resistance",
        ],
        1,
      ),
      "E.m.f.s and internal resistances both add",
      ["Series: E_total = E1 + E2; r_total = r1 + r2.", "Cells in series."],
    ),
    q1(
      "kcphys3-a-cells-08",
      "foundation",
      "Two identical cells connected in parallel have:",
      mcq(
        [
          "e.m.f.s adding",
          "the same e.m.f. but reduced internal resistance",
          "doubled internal resistance",
          "zero e.m.f.",
        ],
        1,
      ),
      "The same e.m.f. but reduced internal resistance",
      [
        "Parallel identical cells: E same, r/2 — better for high current.",
        "Cells in parallel.",
      ],
    ),
    q1(
      "kcphys3-a-cells-09",
      "foundation",
      "On a graph of terminal p.d. V against current I for a cell, the gradient equals:",
      mcq(["E", "−r", "I/E", "1/r"], 1),
      "−r",
      [
        "V = E − Ir is linear with gradient −r.",
        "Interpret the V–I characteristic.",
      ],
    ),
    q1(
      "kcphys3-a-cells-10",
      "standard",
      "A cell of e.m.f. 6 V and internal resistance 0.2 Ω is connected to a 5.8 Ω resistor. Calculate the current.",
      num(1, "A"),
      "I = 1 A",
      [
        "Total R = 5.8 + 0.2 = 6 Ω; I = 6/6 = 1 A.",
        "Include internal resistance in total resistance.",
      ],
    ),
    q1(
      "kcphys3-a-cells-11",
      "standard",
      "For the circuit in question 10 conditions (E = 6 V, r = 0.2 Ω, R = 5.8 Ω), find the terminal p.d.",
      num(5.8, "V"),
      "V = 5.8 V",
      ["V = E − Ir = 6 − (1 × 0.2) = 5.8 V.", "Or V = IR = 1 × 5.8."],
    ),
    q1(
      "kcphys3-a-cells-12",
      "standard",
      "A cell has e.m.f. 12 V and internal resistance 0.5 Ω. The maximum current it can deliver is:",
      num(24, "A"),
      "I_max = 24 A",
      ["I_max = E/r = 12/0.5 = 24 A.", "Short-circuit condition."],
    ),
    q1(
      "kcphys3-a-cells-13",
      "standard",
      "A cell of e.m.f. 9 V and internal resistance 1 Ω delivers a current of 2 A. The terminal p.d. is:",
      num(7, "V"),
      "V = 7 V",
      ["V = E − Ir = 9 − (2 × 1) = 7 V.", "Apply V = E − Ir."],
    ),
    q1(
      "kcphys3-a-cells-14",
      "standard",
      "Two cells of e.m.f. 1.5 V each and internal resistance 0.1 Ω each are connected in series across a 2.8 Ω resistor. The current is:",
      num(1, "A"),
      "I = 1 A",
      [
        "E_total = 3 V; r_total = 0.2 Ω; total R = 3 Ω; I = 3/3 = 1 A.",
        "Add e.m.f.s and internal resistances.",
      ],
    ),
    q1(
      "kcphys3-a-cells-15",
      "standard",
      "A battery of e.m.f. 24 V and internal resistance 0.4 Ω supplies a current of 5 A. The terminal p.d. is:",
      num(22, "V"),
      "V = 22 V",
      ["V = E − Ir = 24 − (5 × 0.4) = 24 − 2 = 22 V.", "Lost volts = 2 V."],
    ),
    q1(
      "kcphys3-a-cells-16",
      "standard",
      "A voltmeter of very high resistance connected across a cell reads 1.5 V. When the cell is connected to a circuit, the voltmeter reads 1.4 V. This is because:",
      mcq(
        [
          "the cell is discharging",
          "current causes a p.d. drop across the internal resistance",
          "the voltmeter is faulty",
          "the e.m.f. has increased",
        ],
        1,
      ),
      "Current causes a p.d. drop across the internal resistance",
      [
        "Open circuit reads E = 1.5 V; under load V = E − Ir = 1.4 V.",
        "Interpret the readings.",
      ],
    ),
    q1(
      "kcphys3-a-cells-17",
      "standard",
      "If the internal resistance of a cell increases while e.m.f. stays the same, the maximum current it can supply:",
      mcq(["increases", "decreases", "stays the same", "becomes infinite"], 1),
      "Decreases",
      [
        "I_max = E/r — larger r gives smaller maximum current.",
        "Relate I_max to r.",
      ],
    ),
    bq({
      key: "kcphys3-a-cells-18",
      difficulty: "advanced",
      prompt:
        "A cell of e.m.f. E and internal resistance r is connected to a variable resistor. When the current is 0.5 A the terminal p.d. is 11.5 V; when the current is 2 A the terminal p.d. is 10 V. Determine E and r.",
      answer: text([
        "E = 12 V, r = 1 ohm",
        "e.m.f. 12 V and internal resistance 1 Ω",
      ]),
      finalAnswer: "E = 12 V; r = 1 Ω",
      steps: [
        [
          "V = E − Ir for both cases: 11.5 = E − 0.5r and 10 = E − 2r.",
          "Write the terminal p.d. equation twice.",
          "M1",
        ],
        [
          "Subtract: 1.5 = 1.5r → r = 1 Ω; substitute: E = 11.5 + 0.5 = 12 V.",
          "Solve simultaneous equations.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-a-cells-19",
      "standard",
      "Power is dissipated inside a cell at a rate equal to:",
      mcq(["EI", "I²R", "I²r", "V²/R"], 2),
      "I²r",
      [
        "Internal dissipation = I² × internal resistance.",
        "Power lost inside the cell.",
      ],
    ),
    q1(
      "kcphys3-a-cells-20",
      "advanced",
      "A cell's terminal p.d. is measured for several currents. The graph of V against I has gradient −0.8 Ω and intercept 6 V on the V-axis. The internal resistance and e.m.f. are:",
      mcq(
        [
          "r = 0.8 Ω, E = 6 V",
          "r = 6 Ω, E = 0.8 V",
          "r = −0.8 Ω, E = 6 V",
          "r = 0.8 Ω, E = 0 V",
        ],
        0,
      ),
      "r = 0.8 Ω, E = 6 V",
      [
        "Gradient of V = E − Ir is −r; intercept is E.",
        "Read parameters from the characteristic.",
      ],
    ),
    q1(
      "kcphys3-a-cells-21",
      "advanced",
      "Two identical cells each of e.m.f. 1.5 V and internal resistance 0.2 Ω are connected in parallel and supply a 2.8 Ω resistor. The current is approximately:",
      num(0.52, "A", 0.01),
      "I ≈ 0.52 A",
      [
        "Parallel cells: E = 1.5 V, r = 0.1 Ω; total R = 2.9 Ω; I = 1.5/2.9 ≈ 0.52 A.",
        "Internal resistances halve in parallel.",
      ],
    ),
    q1(
      "kcphys3-a-cells-22",
      "advanced",
      "When two cells of different e.m.f.s are connected in parallel, a current may circulate between them even with no external load. This is called:",
      text([
        "a circulating current",
        "local action",
        "eddy current",
        "induced current",
      ]),
      "A circulating (local action) current",
      [
        "Unequal e.m.f.s drive current around the parallel loop.",
        "Local action wastes energy as heat.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kirchhoff's laws and circuit networks                               */
/* ------------------------------------------------------------------ */

const kirchhoffCircuits = makeConcept({
  slug: "kirchhoff-circuit-networks",
  title: "Kirchhoff's laws and circuit networks",
  summary:
    "Apply Kirchhoff's current and voltage laws to analyse series-parallel networks and multi-loop circuits.",
  lesson: {
    objectives: [
      "State Kirchhoff's current law (junction rule)",
      "State Kirchhoff's voltage law (loop rule)",
      "Apply both laws to simple two-loop networks",
      "Choose efficient strategies for network analysis",
    ],
    explanation: [
      "Kirchhoff's current law (junction rule): the total current entering a junction equals the total current leaving it — charge is conserved. At any node, ΣI_in = ΣI_out.",
      "Kirchhoff's voltage law (loop rule): around any closed loop, the sum of e.m.f.s equals the sum of p.d. drops (IR terms) — energy is conserved. Choose a direction for each loop and be consistent with signs.",
      "For a simple series circuit the laws reduce to familiar results: same current everywhere, voltages add. For parallel branches the p.d. is the same across each branch while currents differ.",
      "Strategy: simplify series/parallel groups first; use current division at junctions (current splits in inverse proportion to branch resistance); use voltage division in series (p.d. splits in proportion to resistance). Kirchhoff's laws are essential when networks cannot be simplified.",
    ],
    keyFacts: [
      {
        title: "Current law",
        statement: "ΣI_in = ΣI_out at any junction — conservation of charge.",
      },
      {
        title: "Voltage law",
        statement:
          "Σemfs = Σ(IR) drops around any closed loop — conservation of energy.",
      },
      {
        title: "Current division",
        statement: "Current through a branch ∝ 1/R of that branch.",
      },
      {
        title: "Voltage division",
        statement:
          "P.d. across a series resistor ∝ its share of total resistance.",
      },
    ],
    workedExample: {
      problem:
        "A 12 V cell of negligible internal resistance drives two resistors R1 = 2 Ω and R2 = 4 Ω in series. Find the current and the p.d. across each resistor.",
      steps: [
        "Total R = 6 Ω; I = 12/6 = 2 A (same everywhere in series).",
        "V1 = IR1 = 2 × 2 = 4 V; V2 = IR2 = 2 × 4 = 8 V; check 4 + 8 = 12 V.",
      ],
      answer: "I = 2 A; V1 = 4 V; V2 = 8 V.",
    },
    commonMistakes: [
      "Forgetting that current is the same through series components",
      "Mixing signs when applying the loop rule — pick directions first",
      "Thinking voltage is the same across series resistors",
      "Assuming current splits equally between unequal parallel branches",
    ],
    realLifeLink:
      "Household wiring is a network: the mains supply splits at the consumer unit into parallel ring circuits, each protected by its own fuse — Kirchhoff's laws govern the whole system.",
  },
  principles: [
    {
      kind: "law",
      title: "Kirchhoff's current law",
      statement:
        "The algebraic sum of currents at any junction is zero — what flows in must flow out.",
    },
    {
      kind: "law",
      title: "Kirchhoff's voltage law",
      statement:
        "The algebraic sum of e.m.f.s and p.d. drops around any closed loop is zero.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-kirchhoff-01",
      "foundation",
      "Kirchhoff's current law states that at any junction:",
      text([
        "the sum of currents entering equals the sum leaving",
        "current is the same in all branches",
        "voltage is divided equally",
      ]),
      "Total current entering a junction equals total current leaving it",
      ["Conservation of charge at a junction.", "State the junction rule."],
    ),
    q1(
      "kcphys3-a-kirchhoff-02",
      "foundation",
      "Kirchhoff's voltage law states that around any closed loop:",
      text([
        "the sum of e.m.f.s equals the sum of p.d. drops",
        "current is constant",
        "resistance is constant",
      ]),
      "The sum of e.m.f.s equals the sum of p.d. (IR) drops around the loop",
      ["Conservation of energy around a loop.", "State the loop rule."],
    ),
    q1(
      "kcphys3-a-kirchhoff-03",
      "foundation",
      "In a series circuit, the quantity that is the same through every component is:",
      mcq(["voltage", "current", "resistance", "power"], 1),
      "Current",
      [
        "Only one path — same charge flow rate throughout.",
        "Series circuit property.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-04",
      "foundation",
      "In a parallel circuit, the quantity that is the same across every branch is:",
      mcq(["current", "voltage", "resistance", "power"], 1),
      "Voltage",
      [
        "All branches connect the same two nodes — same p.d.",
        "Parallel circuit property.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-05",
      "foundation",
      "Kirchhoff's current law is a statement of conservation of:",
      mcq(["energy", "charge", "momentum", "mass"], 1),
      "Charge",
      ["Charge cannot accumulate at a junction.", "Physical basis of the law."],
    ),
    q1(
      "kcphys3-a-kirchhoff-06",
      "foundation",
      "Kirchhoff's voltage law is a statement of conservation of:",
      mcq(["charge", "energy", "current", "resistance"], 1),
      "Energy",
      [
        "Energy supplied by cells equals energy dissipated in resistors.",
        "Physical basis.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-07",
      "foundation",
      "At a junction, a current of 3 A enters and splits into two branches. If one branch carries 1.2 A, the other carries:",
      num(1.8, "A"),
      "1.8 A",
      [
        "I_out total = 3 A; second branch = 3 − 1.2 = 1.8 A.",
        "Apply junction rule.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-08",
      "foundation",
      "Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V supply. The p.d. across the 6 Ω resistor is:",
      num(12, "V"),
      "12 V",
      [
        "Parallel branches share the same p.d. = supply voltage.",
        "Parallel property.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-09",
      "foundation",
      "When simplifying a circuit, the correct first step is usually to:",
      mcq(
        [
          "apply Kirchhoff's laws immediately",
          "combine pure series or pure parallel groups",
          "assume all currents are equal",
          "measure each resistor separately",
        ],
        1,
      ),
      "Combine pure series or parallel groups",
      [
        "Simplify reducible parts before applying the laws.",
        "Analysis strategy.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-10",
      "standard",
      "A 12 V cell of negligible internal resistance is connected to R1 = 2 Ω and R2 = 4 Ω in series. The current is:",
      num(2, "A"),
      "I = 2 A",
      ["R_total = 6 Ω; I = 12/6 = 2 A.", "Series: same current; V = IR."],
    ),
    q1(
      "kcphys3-a-kirchhoff-11",
      "standard",
      "In the circuit of question 10, the p.d. across R1 (2 Ω) is:",
      num(4, "V"),
      "V1 = 4 V",
      ["V1 = IR1 = 2 × 2 = 4 V.", "Voltage division in series."],
    ),
    q1(
      "kcphys3-a-kirchhoff-12",
      "standard",
      "In the same circuit, the p.d. across R2 (4 Ω) is:",
      num(8, "V"),
      "V2 = 8 V",
      [
        "V2 = IR2 = 2 × 4 = 8 V; check 4 + 8 = 12 V.",
        "Voltages in series add to supply.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-13",
      "standard",
      "A 6 V supply is connected across two parallel branches of 4 Ω and 12 Ω. The current through the 4 Ω branch is:",
      num(1.5, "A"),
      "I = 1.5 A",
      [
        "Branch p.d. = 6 V; I = V/R = 6/4 = 1.5 A.",
        "Each branch sees full p.d.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-14",
      "standard",
      "In question 13's circuit, the current through the 12 Ω branch is:",
      num(0.5, "A"),
      "I = 0.5 A",
      ["I = 6/12 = 0.5 A; total current = 2 A.", "Apply Ohm's law per branch."],
    ),
    q1(
      "kcphys3-a-kirchhoff-15",
      "standard",
      "Two cells of 3 V and 5 V are connected so that their e.m.f.s oppose each other around a single loop containing a 4 Ω resistor. The current is:",
      num(0.5, "A"),
      "I = 0.5 A",
      [
        "Net e.m.f. = 5 − 3 = 2 V; I = 2/4 = 0.5 A.",
        "Opposing e.m.f.s subtract around the loop.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-16",
      "standard",
      "Three resistors of 2 Ω, 3 Ω and 6 Ω are in parallel. The equivalent resistance is:",
      num(1, "Ω"),
      "R = 1 Ω",
      [
        "1/R = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1 → R = 1 Ω.",
        "Parallel combination formula.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-17",
      "standard",
      "A current of 2 A flows through R1 = 3 Ω and then splits between R2 = 6 Ω and R3 = 3 Ω in parallel. The current through R2 is:",
      num(0.667, "A", 0.01),
      "I2 ≈ 0.67 A",
      [
        "Current divides inversely to resistance: I2 = 2 × (3/(6+3)) = 2/3 ≈ 0.67 A.",
        "Current division ratio.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-18",
      "standard",
      "The total resistance of three 9 Ω resistors in parallel is:",
      num(3, "Ω"),
      "R = 3 Ω",
      [
        "n identical resistors in parallel: R/n = 9/3 = 3 Ω.",
        "Shortcut for identical parallel resistors.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-19",
      "standard",
      "When applying the loop rule, the correct procedure is to:",
      mcq(
        [
          "add all e.m.f.s and all IR drops regardless of direction",
          "choose a loop direction and keep signs consistent",
          "ignore the cell e.m.f.s",
          "only use junction rule",
        ],
        1,
      ),
      "Choose a loop direction and keep signs consistent",
      [
        "Sign convention is essential for correct sums.",
        "Method for applying KVL.",
      ],
    ),
    bq({
      key: "kcphys3-a-kirchhoff-20",
      difficulty: "advanced",
      prompt:
        "A 12 V cell of negligible internal resistance is connected to a network: R1 = 2 Ω in series with a parallel combination of R2 = 4 Ω and R3 = 12 Ω. (a) Find the equivalent resistance of the parallel section. (b) Find the total current from the cell. (c) Find the p.d. across R1.",
      answer: num(4.8, "V"),
      finalAnswer: "R_parallel = 3 Ω; I = 2.4 A; V across R1 = 4.8 V",
      steps: [
        [
          "1/R_p = 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 → R_p = 3 Ω.",
          "Combine the parallel pair first.",
          "M1",
        ],
        [
          "R_total = 2 + 3 = 5 Ω; I = 12/5 = 2.4 A.",
          "Series combination then Ohm's law.",
          "M1",
        ],
        [
          "V across R1 = IR1 = 2.4 × 2 = 4.8 V; p.d. across parallel section = 7.2 V.",
          "Voltage across series element.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-a-kirchhoff-21",
      "advanced",
      "In a balanced Wheatstone-type analysis using Kirchhoff's laws, the galvanometer reads zero when:",
      mcq(
        [
          "the currents in all four arms are equal",
          "the p.d. across the galvanometer is zero",
          "the supply voltage is zero",
          "all resistances are equal",
        ],
        1,
      ),
      "The p.d. across the galvanometer is zero",
      [
        "Null condition means no current through the detector — both junctions at same potential.",
        "Interpret the balance condition.",
      ],
    ),
    q1(
      "kcphys3-a-kirchhoff-22",
      "advanced",
      "A circuit has two loops sharing a common resistor. To find all branch currents using Kirchhoff's laws you need:",
      mcq(
        [
          "one junction equation and one loop equation",
          "as many independent equations as unknown currents",
          "only Ohm's law",
          "the capacitance of the circuit",
        ],
        1,
      ),
      "As many independent equations as there are unknown currents",
      [
        "Each junction and each independent loop supplies one equation.",
        "Counting equations for mesh analysis.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Potentiometer and Wheatstone bridge                                  */
/* ------------------------------------------------------------------ */

const potentiometerWheatstone = makeConcept({
  slug: "potentiometer-wheatstone",
  title: "Potentiometer and Wheatstone bridge",
  summary:
    "Explain the potentiometer and Wheatstone bridge as null-deflection instruments for measuring e.m.f., internal resistance and unknown resistances.",
  lesson: {
    objectives: [
      "Describe the principle of the potentiometer",
      "Use balance length to compare e.m.f.s and measure resistance",
      "Describe the Wheatstone bridge and its balance condition",
      "State applications and advantages of null methods",
    ],
    explanation: [
      "A potentiometer compares an unknown e.m.f. with a known standard e.m.f. using a uniform resistance wire. A steady current from a driver cell flows through the wire, producing a uniform potential gradient — p.d. is proportional to length along the wire.",
      "At balance, the galvanometer reads zero: the p.d. across the known length of wire equals the e.m.f. of the cell being tested. Since p.d. ∝ length, e.m.f.s are proportional to balance lengths: E_x/E_s = l_x/l_s. No current is drawn from the test cell at balance, so the measurement is accurate.",
      "Internal resistance can be found by measuring balance length first on open circuit (l1) then with a known resistor R across the cell (l2): r = R(l1 − l2)/l2. The potentiometer also compares cell e.m.f.s and measures small p.d.s precisely.",
      "The Wheatstone bridge consists of four resistors P, Q, R, S arranged in a diamond with a galvanometer across one diagonal and a cell across the other. Balance (zero galvanometer current) occurs when P/Q = R/S. It is used to measure unknown resistance, compare resistances and detect small changes in resistance such as in strain gauges and thermistors.",
    ],
    keyFacts: [
      {
        title: "Potentiometer principle",
        statement:
          "Uniform p.d. gradient along the wire; balance length ∝ e.m.f.",
      },
      {
        title: "E.m.f. comparison",
        statement: "E_x/E_s = l_x/l_s at balance (galvanometer zero).",
      },
      {
        title: "Internal resistance",
        statement:
          "r = R(l1 − l2)/l2 where l1 is open-circuit and l2 loaded balance length.",
      },
      {
        title: "Wheatstone condition",
        statement:
          "Balance when P/Q = R/S — no current through the galvanometer.",
      },
      {
        title: "Null method advantage",
        statement:
          "No current drawn from the source at balance → high accuracy.",
      },
    ],
    workedExample: {
      problem:
        "A standard cell of 1.2 V balances at 48 cm on a potentiometer wire. An unknown cell balances at 60 cm. Find the unknown e.m.f.",
      steps: [
        "E_x = E_s × (l_x/l_s) = 1.2 × (60/48).",
        "E_x = 1.2 × 1.25 = 1.5 V.",
      ],
      answer: "E_x = 1.5 V.",
    },
    commonMistakes: [
      "Forgetting the galvanometer must read zero (balance) before recording length",
      "Using lengths in different units inconsistently",
      "Thinking current flows through the test cell at balance — it does not",
      "Reversing the ratio when comparing e.m.f.s to balance lengths",
    ],
    realLifeLink:
      "Potentiometers were the volume controls of old radios and are still used in joysticks; Wheatstone bridges are inside digital multimeters' ohmmeter circuits.",
  },
  principles: [
    {
      kind: "law",
      title: "Potentiometer balance",
      statement:
        "At balance, e.m.f. is proportional to balance length: E_x/E_s = l_x/l_s.",
    },
    {
      kind: "law",
      title: "Wheatstone bridge",
      statement:
        "The bridge is balanced when P/Q = R/S, i.e. the ratio of one pair of arms equals the ratio of the other pair.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-potwheat-01",
      "foundation",
      "A potentiometer measures e.m.f. by comparing it with:",
      mcq(
        [
          "a fixed resistor",
          "a standard known e.m.f.",
          "the resistance of the wire",
          "the current in the circuit",
        ],
        1,
      ),
      "A standard known e.m.f.",
      [
        "The potentiometer is a comparator instrument.",
        "Purpose of the instrument.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-02",
      "foundation",
      "At balance in a potentiometer, the galvanometer reads:",
      mcq(["maximum", "zero", "half scale", "a steady current"], 1),
      "Zero",
      [
        "Null deflection means the p.d.s are equal — no current through galvanometer.",
        "Balance condition.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-03",
      "foundation",
      "In a potentiometer, the potential gradient along the wire is uniform because:",
      text([
        "the wire has uniform resistance per unit length and steady current",
        "the wire is made of the same material throughout",
        "the driver cell has zero internal resistance",
      ]),
      "Uniform wire with steady current gives constant p.d. per unit length",
      [
        "Constant I and constant resistance per length → constant dV/dl.",
        "Why the gradient is uniform.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-04",
      "foundation",
      "The Wheatstone bridge is balanced when the galvanometer reads:",
      mcq(["maximum", "zero", "half", "unstable"], 1),
      "Zero",
      [
        "Null condition — both galvanometer terminals at equal potential.",
        "Balance condition.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-05",
      "foundation",
      "The Wheatstone bridge balance condition is:",
      mcq(
        [
          "P + Q = R + S",
          "P/Q = R/S",
          "P × Q = R × S",
          "P = R and Q = S always",
        ],
        1,
      ),
      "P/Q = R/S",
      ["Ratios of opposite arm pairs must be equal.", "State the condition."],
    ),
    q1(
      "kcphys3-a-potwheat-06",
      "foundation",
      "A potentiometer gives accurate e.m.f. measurements because at balance:",
      mcq(
        [
          "maximum current flows",
          "no current is drawn from the test cell",
          "the wire gets hot",
          "the galvanometer is bypassed",
        ],
        1,
      ),
      "No current is drawn from the test cell",
      [
        "Null method — source is on open circuit at balance.",
        "Advantage of null method.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-07",
      "foundation",
      "The driver cell in a potentiometer supplies:",
      text([
        "the test e.m.f.",
        "a steady current through the potentiometer wire",
        "the galvanometer current",
        "the unknown resistance",
      ]),
      "A steady current through the potentiometer wire",
      [
        "The driver establishes the uniform potential gradient.",
        "Role of driver cell.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-08",
      "foundation",
      "A Wheatstone bridge is used to measure:",
      mcq(["current", "unknown resistance", "capacitance", "frequency"], 1),
      "Unknown resistance",
      ["It compares resistance ratios precisely.", "Application."],
    ),
    q1(
      "kcphys3-a-potwheat-09",
      "foundation",
      "Making the potentiometer wire longer (with the same driver current) generally:",
      mcq(
        [
          "reduces sensitivity",
          "increases sensitivity and measurement range",
          "has no effect",
          "stops the galvanometer working",
        ],
        1,
      ),
      "Increases sensitivity and range",
      [
        "Smaller p.d. per unit length → finer length resolution.",
        "Wire length and sensitivity.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-10",
      "standard",
      "A standard cell of 1.5 V balances at 75 cm. An unknown cell balances at 50 cm. The unknown e.m.f. is:",
      num(1, "V"),
      "E_x = 1.0 V",
      ["E_x = 1.5 × (50/75) = 1.5 × 2/3 = 1.0 V.", "E ∝ balance length."],
    ),
    q1(
      "kcphys3-a-potwheat-11",
      "standard",
      "A cell balances at 60 cm on open circuit and at 40 cm when a 6 Ω resistor is connected across it. The internal resistance is:",
      num(3, "Ω"),
      "r = 3 Ω",
      [
        "r = R(l1 − l2)/l2 = 6 × (60 − 40)/40 = 6 × 0.5 = 3 Ω.",
        "Internal resistance formula.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-12",
      "standard",
      "In a Wheatstone bridge, P = 10 Ω and Q = 20 Ω. If S = 8 Ω, the value of R at balance is:",
      num(4, "Ω"),
      "R = 4 Ω",
      [
        "P/Q = R/S → 10/20 = R/8 → R = 8 × 0.5 = 4 Ω.",
        "Apply balance condition.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-13",
      "standard",
      "If the balance point in a potentiometer moves towards the zero end when the driver current is reduced, the p.d. per unit length has:",
      mcq(["increased", "decreased", "stayed the same", "become zero"], 1),
      "Decreased",
      [
        "Less driver current → smaller gradient → balance occurs earlier for the same e.m.f.",
        "Effect of driver current on gradient.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-14",
      "standard",
      "A potentiometer can be used to compare the e.m.f.s of two cells because:",
      mcq(
        [
          "the longer wire has more resistance",
          "e.m.f.s are proportional to balance lengths",
          "cells cannot be connected directly",
          "the galvanometer amplifies e.m.f.",
        ],
        1,
      ),
      "E.m.f.s are proportional to balance lengths",
      ["E_x/E_s = l_x/l_s at null.", "Basis of comparison."],
    ),
    q1(
      "kcphys3-a-potwheat-15",
      "standard",
      "A cell of e.m.f. 2.0 V is tested on a potentiometer. On open circuit it balances at 80 cm; with a 4 Ω resistor across it, at 60 cm. The internal resistance is:",
      num(1.33, "Ω", 0.01),
      "r ≈ 1.33 Ω",
      [
        "r = 4 × (80 − 60)/60 = 4 × 20/60 = 1.33 Ω.",
        "Apply r = R(l1 − l2)/l2.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-16",
      "standard",
      "In a Wheatstone bridge, P = 5 Ω and Q = 10 Ω form one ratio arm pair and the balance condition P/Q = X/S applies with S = 6 Ω in the other pair. Find the unknown resistance X.",
      num(3, "Ω"),
      "X = 3 Ω",
      [
        "Balance condition: P/Q = X/S → 5/10 = X/6 → X = 6 × 0.5 = 3 Ω.",
        "Equate the arm ratios at balance.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-17",
      "standard",
      "A potentiometer wire is 2 m long and the driver p.d. is 4 V across it. The p.d. per unit length is:",
      num(2, "V/m"),
      "2 V m⁻¹",
      ["Gradient = V/L = 4/2 = 2 V per metre.", "Uniform potential gradient."],
    ),
    q1(
      "kcphys3-a-potwheat-18",
      "standard",
      "A cell balances at 45 cm against a standard 1.5 V cell balancing at 60 cm. The unknown e.m.f. is:",
      num(1.125, "V", 0.001),
      "E_x = 1.125 V",
      ["E_x = 1.5 × 45/60 = 1.125 V.", "Ratio of balance lengths."],
    ),
    q1(
      "kcphys3-a-potwheat-19",
      "standard",
      "The galvanometer in a Wheatstone bridge detects:",
      mcq(
        [
          "the supply voltage",
          "current through the bridge's central branch",
          "the resistance of the wire",
          "the temperature of the arms",
        ],
        1,
      ),
      "Current through the bridge's central branch",
      [
        "It reads zero at balance and shows imbalance otherwise.",
        "Role of galvanometer.",
      ],
    ),
    bq({
      key: "kcphys3-a-potwheat-20",
      difficulty: "advanced",
      prompt:
        "In a potentiometer experiment, a standard cell of e.m.f. 1.02 V balances at 51 cm. A Leclanché cell balances at 68 cm on open circuit and at 51 cm when a 10 Ω resistor is connected across it. (a) Find the e.m.f. of the Leclanché cell. (b) Find its internal resistance.",
      answer: num(1.36, "V", 0.01),
      finalAnswer: "E = 1.36 V; r = 3.33 Ω",
      steps: [
        [
          "E_x = 1.02 × (68/51) = 1.02 × 4/3 = 1.36 V.",
          "Balance lengths give e.m.f. ratio.",
          "M1",
        ],
        [
          "r = R(l1 − l2)/l2 = 10 × (68 − 51)/51 = 10 × 17/51 = 3.33 Ω.",
          "Internal resistance formula.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-a-potwheat-21",
      "advanced",
      "A Wheatstone bridge fails to balance because one arm resistor has changed value slightly. The galvanometer will show:",
      mcq(
        [
          "zero still",
          "a small current indicating imbalance",
          "maximum current always",
          "alternating current",
        ],
        1,
      ),
      "A small current indicating imbalance",
      [
        "Any deviation from P/Q = R/S drives current through the galvanometer.",
        "Sensitivity of the bridge.",
      ],
    ),
    q1(
      "kcphys3-a-potwheat-22",
      "advanced",
      "A student measures a cell's e.m.f. with a potentiometer and obtains a value higher than when measuring the same cell with a low-resistance voltmeter. The reason is:",
      mcq(
        [
          "the potentiometer draws current at balance",
          "the voltmeter draws current, causing a drop across internal resistance",
          "the potentiometer wire is longer",
          "the cell charges during measurement",
        ],
        1,
      ),
      "The voltmeter draws current, causing a drop across internal resistance",
      [
        "The potentiometer draws no current at balance (true e.m.f.); the voltmeter loads the cell.",
        "Null method vs loaded measurement.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Electromagnetic induction, generators and transformers               */
/* ------------------------------------------------------------------ */

const inductionTransformers = makeConcept({
  slug: "induction-generators-transformers",
  title: "Electromagnetic induction, generators and transformers",
  summary:
    "Apply Faraday's and Lenz's laws quantitatively, describe a.c. and d.c. generators, and analyse transformers and a.c. transmission.",
  lesson: {
    objectives: [
      "State Faraday's and Lenz's laws quantitatively",
      "Calculate induced e.m.f. from rate of change of flux linkage",
      "Describe the a.c. generator and the role of the commutator",
      "Apply the transformer ratio and analyse transmission losses",
    ],
    explanation: [
      "Faraday's law: the induced e.m.f. equals the rate of change of magnetic flux linkage — ε = N ΔΦ/Δt = NBA/Δt for a coil of N turns cutting a field B over area A in time Δt. The e.m.f. is induced only while the flux is changing.",
      "Lenz's law: the induced e.m.f. opposes the change producing it — the induced current flows so as to create a field opposing the change in flux. This is why the motor effect and induction conserve energy.",
      "A simple a.c. generator rotates a coil in a magnetic field; the induced e.m.f. varies sinusoidally as the coil cuts field lines at varying rates. Slip rings deliver the alternating output; a split-ring commutator reverses connections each half-turn to give d.c. output from a d.c. generator.",
      "A transformer steps voltage up or down using mutual induction between primary and secondary coils: Vs/Vp = Ns/Np = Is/Ip (ideal transformer). Step-up transformers raise voltage for transmission, which reduces current and hence I²R power losses in cables. Kenya uses a.c. at 50 Hz.",
    ],
    keyFacts: [
      {
        title: "Faraday's law",
        statement:
          "ε = N ΔΦ/Δt = NBA/Δt — e.m.f. equals rate of change of flux linkage.",
      },
      {
        title: "Lenz's law",
        statement:
          "Induced e.m.f. opposes the change in flux that produces it.",
      },
      {
        title: "A.C. generator",
        statement:
          "Coil rotating in a field; slip rings give a.c.; commutator gives d.c.",
      },
      {
        title: "Transformer ratio",
        statement: "Vs/Vp = Ns/Np = Is/Ip for an ideal transformer.",
      },
      {
        title: "Transmission",
        statement:
          "High voltage → low current → low I²R losses; Kenya: 50 Hz a.c.",
      },
    ],
    workedExample: {
      problem:
        "A coil of 200 turns and area 400 cm² rotates from a position parallel to a 0.05 T field to perpendicular in 0.1 s. Calculate the induced e.m.f.",
      steps: [
        "A = 400 cm² = 0.04 m²; ΔΦ = BA = 0.05 × 0.04 = 0.002 Wb.",
        "ε = NΔΦ/Δt = 200 × 0.002 / 0.1 = 4 V.",
      ],
      answer: "ε = 4 V.",
    },
    commonMistakes: [
      "Using area in cm² without converting to m²",
      "Forgetting the number of turns N in flux linkage",
      "Thinking induction occurs when flux is constant — only when it changes",
      "Reversing the transformer ratio — Vs/Vp = Ns/Np",
    ],
    realLifeLink:
      "Hydroelectric dams in Kenya spin generators at 50 Hz; transformers step the output up to 132 kV or more for long-distance transmission to towns.",
  },
  principles: [
    {
      kind: "law",
      title: "Faraday's law",
      statement:
        "Induced e.m.f. equals the rate of change of magnetic flux linkage: ε = N ΔΦ/Δt.",
    },
    {
      kind: "law",
      title: "Lenz's law",
      statement:
        "The direction of the induced e.m.f. is such that it opposes the change in flux producing it.",
    },
    {
      kind: "formula",
      title: "Transformer relation",
      statement: "Vs/Vp = Ns/Np = Is/Ip for an ideal transformer.",
    },
  ],
  questions: [
    q1(
      "kcphys3-a-induction-01",
      "foundation",
      "Faraday's law states that the induced e.m.f. is proportional to:",
      text([
        "the rate of change of magnetic flux linkage",
        "the strength of the magnet alone",
        "the size of the coil alone",
      ]),
      "The rate of change of magnetic flux linkage",
      ["ε = N ΔΦ/Δt.", "State Faraday's law."],
    ),
    q1(
      "kcphys3-a-induction-02",
      "foundation",
      "Lenz's law states that the induced e.m.f.:",
      text([
        "assists the change producing it",
        "opposes the change producing it",
        "is independent of direction",
      ]),
      "Opposes the change in flux that produces it",
      [
        "The induced effect resists the change — energy conservation.",
        "State Lenz's law.",
      ],
    ),
    q1(
      "kcphys3-a-induction-03",
      "foundation",
      "An induced e.m.f. is produced in a coil only when:",
      mcq(
        [
          "the coil is stationary in a field",
          "the magnetic flux through the coil is changing",
          "the coil carries steady current",
          "the field is uniform",
        ],
        1,
      ),
      "The magnetic flux through the coil is changing",
      ["Constant flux → no induced e.m.f.", "Condition for induction."],
    ),
    q1(
      "kcphys3-a-induction-04",
      "foundation",
      "In an a.c. generator, the coil connects to the external circuit through:",
      mcq(
        [
          "a split-ring commutator only",
          "two slip rings",
          "a diode",
          "a transformer",
        ],
        1,
      ),
      "Two slip rings",
      [
        "Slip rings allow the alternating output to reach the circuit.",
        "Generator parts.",
      ],
    ),
    q1(
      "kcphys3-a-induction-05",
      "foundation",
      "A split-ring commutator in a generator is used to produce:",
      mcq(
        ["a.c. output", "d.c. output", "high voltage", "induced resistance"],
        1,
      ),
      "D.c. output",
      [
        "It reverses coil connections each half-turn so current flows one way.",
        "Commutator function.",
      ],
    ),
    q1(
      "kcphys3-a-induction-06",
      "foundation",
      "A transformer works on the principle of:",
      mcq(
        [
          "electromagnetic induction / mutual induction",
          "the motor effect",
          "electrostatic attraction",
          "photoelectric emission",
        ],
        0,
      ),
      "Mutual electromagnetic induction",
      [
        "Changing current in primary induces e.m.f. in secondary.",
        "Transformer principle.",
      ],
    ),
    q1(
      "kcphys3-a-induction-07",
      "foundation",
      "For an ideal transformer, Vs/Vp equals:",
      mcq(["Np/Ns", "Ns/Np", "Is/Ip only", "Vp/Vs"], 1),
      "Ns/Np",
      ["Voltage ratio equals turns ratio.", "Transformer ratio."],
    ),
    q1(
      "kcphys3-a-induction-08",
      "foundation",
      "Kenya's mains electricity frequency is:",
      mcq(["50 Hz", "60 Hz", "100 Hz", "25 Hz"], 0),
      "50 Hz",
      ["Kenya uses 50 Hz a.c. supply.", "Local mains frequency."],
    ),
    q1(
      "kcphys3-a-induction-09",
      "foundation",
      "Self-induction is the induction of an e.m.f. in a coil due to:",
      text([
        "a nearby separate coil",
        "a change in its own current",
        "a permanent magnet only",
        "the Earth's field",
      ]),
      "A change in the coil's own current",
      [
        "Changing I produces a changing flux linkage in the same coil.",
        "Self vs mutual induction.",
      ],
    ),
    q1(
      "kcphys3-a-induction-10",
      "standard",
      "A coil of 100 turns and area 0.02 m² is placed perpendicular to a field of 0.4 T. If the field is reduced to zero in 0.05 s, the induced e.m.f. is:",
      num(16, "V"),
      "ε = 16 V",
      [
        "ΔΦ = BA = 0.4 × 0.02 = 0.008 Wb; ε = NΔΦ/Δt = 100 × 0.008/0.05 = 16 V.",
        "Apply Faraday's law.",
      ],
    ),
    q1(
      "kcphys3-a-induction-11",
      "standard",
      "The flux through each turn of a 50-turn coil changes by 0.004 Wb in 0.02 s. The induced e.m.f. is:",
      num(10, "V"),
      "ε = 10 V",
      [
        "ε = N ΔΦ/Δt = 50 × 0.004/0.02 = 0.2/0.02 = 10 V.",
        "Flux linkage = NΦ.",
      ],
    ),
    q1(
      "kcphys3-a-induction-12",
      "standard",
      "A transformer has 2000 primary turns and 100 secondary turns. If the primary p.d. is 240 V, the secondary p.d. is:",
      num(12, "V"),
      "Vs = 12 V",
      ["Vs = Vp × Ns/Np = 240 × 100/2000 = 12 V.", "Step-down transformer."],
    ),
    q1(
      "kcphys3-a-induction-13",
      "standard",
      "A step-up transformer has primary 500 turns and secondary 5000 turns. The input p.d. is 240 V. The output p.d. is:",
      num(2400, "V"),
      "Vs = 2400 V",
      ["Vs = 240 × 5000/500 = 240 × 10 = 2400 V.", "Step-up ratio."],
    ),
    q1(
      "kcphys3-a-induction-14",
      "standard",
      "In the transformer of question 13, if the primary current is 2 A, the secondary current (ideal transformer) is:",
      num(0.2, "A"),
      "Is = 0.2 A",
      [
        "Vp Ip = Vs Is → Is = (240 × 2)/2400 = 0.2 A.",
        "Power conservation in ideal transformer.",
      ],
    ),
    q1(
      "kcphys3-a-induction-15",
      "standard",
      "Electricity is transmitted at high voltage because:",
      mcq(
        [
          "it is safer for birds",
          "higher voltage means lower current and lower I²R losses",
          "transformers only work at high voltage",
          "insulators work better at high voltage",
        ],
        1,
      ),
      "Higher voltage gives lower current and lower I²R losses",
      [
        "P = VI fixed; I = P/V lower at high V; loss = I²R.",
        "Reason for high-voltage transmission.",
      ],
    ),
    q1(
      "kcphys3-a-induction-16",
      "standard",
      "When a magnet is pushed into a coil connected to a galvanometer, the pointer deflects only while the magnet is:",
      mcq(
        [
          "stationary inside the coil",
          "moving — flux is changing",
          "removed completely",
          "demagnetised",
        ],
        1,
      ),
      "Moving — the flux is changing",
      [
        "Induced e.m.f. exists only during the change.",
        "Flux change requirement.",
      ],
    ),
    q1(
      "kcphys3-a-induction-17",
      "standard",
      "Lenz's law is a consequence of the conservation of:",
      mcq(["charge", "energy", "momentum", "mass"], 1),
      "Energy",
      [
        "The induced current opposes the change so mechanical work is converted to electrical energy — no energy is created.",
        "Physical basis.",
      ],
    ),
    q1(
      "kcphys3-a-induction-18",
      "standard",
      "Doubling the number of turns on a generator coil while keeping all else constant:",
      mcq(
        [
          "halves the induced e.m.f.",
          "doubles the induced e.m.f.",
          "has no effect",
          "only changes frequency",
        ],
        1,
      ),
      "Doubles the induced e.m.f.",
      ["ε ∝ N — flux linkage doubles.", "Effect of turns on e.m.f."],
    ),
    q1(
      "kcphys3-a-induction-19",
      "standard",
      "A step-down transformer is used in a phone charger's power supply to:",
      mcq(
        [
          "increase current at low voltage for electronic circuits",
          "increase voltage for the battery",
          "convert d.c. to a.c.",
          "store charge",
        ],
        0,
      ),
      "Reduce voltage (and raise current) for the electronic circuit",
      ["Mains 240 V stepped down to ~5–12 V.", "Transformer application."],
    ),
    bq({
      key: "kcphys3-a-induction-20",
      difficulty: "advanced",
      prompt:
        "A transformer steps 240 V down to 12 V. The secondary coil has 150 turns. (a) Find the primary turns. (b) If the secondary current is 2 A, find the primary current assuming an ideal transformer. (c) Find the power output.",
      answer: text(["Np = 3000 turns; Ip = 0.1 A; P = 24 W"]),
      finalAnswer: "Np = 3000 turns; Ip = 0.1 A; P = 24 W",
      steps: [
        [
          "Np/Ns = Vp/Vs = 240/12 = 20 → Np = 20 × 150 = 3000 turns.",
          "Turns ratio equals voltage ratio.",
          "M1",
        ],
        [
          "Is/Ip = Np/Ns = 20 → Ip = 2/20 = 0.1 A (or Ip = Vs Is/Vp = 12 × 2/240).",
          "Current ratio inverse to turns ratio.",
          "M1",
        ],
        [
          "P = Vs Is = 12 × 2 = 24 W (= Vp Ip = 240 × 0.1).",
          "Power conserved in ideal transformer.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys3-a-induction-21",
      "advanced",
      "A coil rotating in a magnetic field produces an e.m.f. that varies sinusoidally because:",
      mcq(
        [
          "the resistance of the coil varies",
          "the rate of cutting field lines varies as the coil rotates",
          "the field strength changes",
          "the commutator reverses polarity",
        ],
        1,
      ),
      "The rate of cutting field lines varies as the coil rotates",
      [
        "Maximum e.m.f. when cutting fastest; zero when parallel to field.",
        "Origin of sinusoidal output.",
      ],
    ),
    q1(
      "kcphys3-a-induction-22",
      "advanced",
      "A coil rotating steadily in a magnetic field produces maximum induced e.m.f. when the coil plane is:",
      mcq(
        [
          "parallel to the field",
          "perpendicular to the field",
          "at 45° to the field",
          "edge-on with no flux linkage",
        ],
        0,
      ),
      "Parallel to the field",
      [
        "Flux linkage λ = NBA cosθ changes fastest when θ = 90°, i.e. the coil plane is parallel to B — this is where e.m.f. is maximum.",
        "Maximum rate of change of flux linkage.",
      ],
    ),
    q1(
      "kcphys3-a-induction-23",
      "advanced",
      "Eddy currents are induced currents in:",
      mcq(
        [
          "the transformer windings only",
          "bulk conductors experiencing changing magnetic flux",
          "the galvanometer",
          "insulating materials",
        ],
        1,
      ),
      "Bulk conductors experiencing changing magnetic flux",
      [
        "Changing flux induces circulating currents in solid metal — they cause heating losses.",
        "Eddy currents and Lenz's law.",
      ],
    ),
  ],
});

export const kcsePhysF3ExpandA: StrandSeed[] = [
  {
    slug: "electrostatics-and-dc-circuits",
    title: "Electrostatics and D.C. Circuits",
    subStrands: [
      {
        slug: "electrostatics",
        title: "Electrostatics",
        description:
          "Coulomb's law, electric fields, potential, potential difference and capacitors.",
        concepts: [coulombElectricFields, potentialCapacitors],
      },
      {
        slug: "dc-circuits-deep",
        title: "D.C. circuits — deeper analysis",
        description:
          "Internal resistance, e.m.f., Kirchhoff's laws, potentiometer and Wheatstone bridge.",
        concepts: [
          cellsInternalResistance,
          kirchhoffCircuits,
          potentiometerWheatstone,
        ],
      },
    ],
  },
  {
    slug: "electromagnetic-induction",
    title: "Electromagnetic Induction",
    subStrands: [
      {
        slug: "induction-and-transformers",
        title: "Induction, generators and transformers",
        description:
          "Faraday's and Lenz's laws, a.c./d.c. generators, transformers and a.c. transmission.",
        concepts: [inductionTransformers],
      },
    ],
  },
];
