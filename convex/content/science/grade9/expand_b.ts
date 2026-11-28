import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* Strand 5 (extension): Electricity and Health.                       */
/* KICD Grade 9 Integrated Science topics not covered by the three     */
/* existing strands or by expand_a: electric circuits and components,  */
/* Ohm's law with series/parallel circuits and electrical power,       */
/* communicable diseases and immunity, and non-communicable diseases   */
/* with healthy living.                                                */
/* ------------------------------------------------------------------ */

/* ================================================================== */
/* Sub-strand 1: Electricity                                           */
/* ================================================================== */

const circuits = makeConcept({
  slug: "electric-circuits-and-components",
  title: "Electric circuits, current and components",
  summary:
    "Identify the parts of a simple electric circuit, explain current, voltage and resistance, and distinguish conductors from insulators.",
  lesson: {
    objectives: [
      "Define electric current, voltage (potential difference) and resistance and give their units",
      "Name the components of a simple circuit and describe their symbols",
      "Explain that current needs a complete closed path through a conductor",
      "Classify materials as electrical conductors or insulators",
    ],
    explanation: [
      "Electric current is the flow of electric charge (electrons) through a conductor. It is measured in amperes (A) with an ammeter. Voltage, also called potential difference, is the push that drives the current — it is measured in volts (V) with a voltmeter. Resistance is the opposition to the flow of current and is measured in ohms (ohm). Current flows from the positive terminal of a cell, through the circuit, back to the negative terminal.",
      "A simple circuit needs an energy source (one or more cells or a battery), conducting wires, a load such as a bulb, and usually a switch. The ammeter is connected in series with the circuit so that all the current passes through it. The voltmeter is connected in parallel across the component whose voltage is being measured. A switch, when open, breaks the circuit and stops the current.",
      "Current only flows when there is a complete, unbroken path of conducting material. If any part of the circuit is broken — an open switch, a loose wire, a blown fuse or a dead cell — the current stops and the bulb goes off. Cells joined in series (end to end, positive to negative) add their voltages; cells joined in parallel give the same voltage but last longer.",
      "Materials that allow current to pass easily are electrical conductors — metals such as copper, aluminium, silver and gold, plus graphite and most metals' alloys. Materials that do not allow current to pass are insulators — rubber, plastic, glass, dry wood, air and pure water. Copper wire is used in circuits because copper is an excellent conductor; the plastic coating on the wire is an insulator that keeps us safe.",
    ],
    keyFacts: [
      {
        title: "Units",
        statement:
          "Current in amperes (A), voltage in volts (V), resistance in ohms (ohm).",
      },
      {
        title: "Closed circuit",
        statement:
          "Current flows only through a complete, unbroken conducting path.",
      },
      {
        title: "Meter placement",
        statement: "Ammeter in series; voltmeter in parallel across the component.",
      },
      {
        title: "Cells in series",
        statement: "Voltages add when cells are joined positive to negative.",
      },
      {
        title: "Conductors vs insulators",
        statement:
          "Metals conduct; rubber, plastic, glass and dry wood insulate.",
      },
    ],
    workedExample: {
      problem:
        "A student connects a cell, a switch and a bulb with wires, but the bulb does not light. The switch is closed. Give two possible reasons.",
      steps: [
        "Check that the circuit forms one complete loop from the cell, through the bulb and back to the cell.",
        "Find any break: a loose wire, a dead cell, a damaged bulb filament or a faulty connection.",
      ],
      answer:
        "Any break in the path, e.g. a loose wire or a dead cell, stops the current so the bulb does not light.",
    },
    commonMistakes: [
      "Thinking current flows through air or any material — it needs a conductor",
      "Connecting the ammeter in parallel (it can be damaged) instead of in series",
      "Believing a circuit works with the switch open",
      "Forgetting that cells in series add their voltages",
    ],
    realLifeLink:
      "Every torch, phone charger and kitchen appliance works on a closed circuit. The three-pin plug on appliances like electric kettles uses a fuse and an earth wire for safety, and the plastic casing is an insulator that protects the user.",
    diagrams: [
      table(
        ["Component", "Function", "Symbol shape"],
        [
          ["Cell / battery", "Provides voltage (emf)", "Long and short parallel lines"],
          ["Wire", "Carries current", "Straight line"],
          ["Bulb / resistor", "Load that uses current", "Rectangle or circle with cross"],
          ["Switch", "Opens or closes the circuit", "Break in the line with lever"],
          ["Ammeter", "Measures current (A)", "Circle with letter A"],
          ["Voltmeter", "Measures voltage (V)", "Circle with letter V"],
        ],
        "Components of a simple electric circuit",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Electric current",
      statement:
        "Flow of electric charge through a conductor, measured in amperes.",
    },
    {
      kind: "definition",
      title: "Voltage",
      statement:
        "Potential difference that drives current; measured in volts.",
    },
    {
      kind: "convention",
      title: "Meter connection",
      statement: "Ammeter in series; voltmeter in parallel.",
    },
    {
      kind: "definition",
      title: "Conductor",
      statement:
        "A material that allows electric current to pass through it.",
    },
  ],
  questions: [
    q1(
      "is9b-circ-01",
      "foundation",
      "Electric current is best defined as:",
      mcq(
        [
          "The energy stored in a battery",
          "The flow of electric charge through a conductor",
          "The opposition to the flow of charge",
          "The push that drives charge around a circuit",
        ],
        1,
      ),
      "The flow of electric charge through a conductor",
      [
        "Current is the movement of charge carriers (electrons).",
        "Recall the definition of current.",
      ],
    ),
    q1(
      "is9b-circ-02",
      "foundation",
      "The SI unit of electric current is the:",
      mcq(["Volt, V", "Ohm", "Ampere, A", "Watt, W"], 2),
      "Ampere (A)",
      ["Current is measured in amperes.", "Recall the unit of current."],
    ),
    q1(
      "is9b-circ-03",
      "foundation",
      "Voltage is also called:",
      mcq(
        [
          "Electric charge",
          "Potential difference",
          "Electrical resistance",
          "Electric power",
        ],
        1,
      ),
      "Potential difference",
      [
        "Voltage and potential difference are the same quantity.",
        "Recall the alternative name for voltage.",
      ],
    ),
    q1(
      "is9b-circ-04",
      "foundation",
      "The unit of resistance is the:",
      mcq(["Ampere", "Volt", "Joule", "Ohm"], 3),
      "Ohm",
      ["Resistance is measured in ohms.", "Recall the unit of resistance."],
    ),
    q1(
      "is9b-circ-05",
      "foundation",
      "Which component provides the voltage in a simple circuit?",
      mcq(
        ["The bulb", "The switch", "The cell (or battery)", "The connecting wires"],
        2,
      ),
      "The cell (or battery)",
      [
        "The cell converts chemical energy to electrical energy and provides the emf.",
        "Identify the energy source.",
      ],
    ),
    q1(
      "is9b-circ-07",
      "foundation",
      "Which of the following is a good electrical conductor?",
      mcq(["Rubber", "Copper", "Dry wood", "Glass"], 1),
      "Copper",
      [
        "Metals such as copper conduct electricity well.",
        "Recall conductor examples.",
      ],
    ),
    q1(
      "is9b-circ-08",
      "foundation",
      "Which of the following is an electrical insulator?",
      mcq(["Aluminium", "Iron", "Silver", "Plastic"], 3),
      "Plastic",
      [
        "Plastic does not allow current to pass; it insulates.",
        "Recall insulator examples.",
      ],
    ),
    q1(
      "is9b-circ-09",
      "foundation",
      "An ammeter is used to measure:",
      mcq(["Voltage", "Current", "Resistance", "Power"], 1),
      "Current",
      ["The ammeter measures current in amperes.", "Match instrument to quantity."],
    ),
    q1(
      "is9b-circ-10",
      "foundation",
      "A voltmeter is connected across a component. This means it is connected in:",
      mcq(["Series", "Parallel", "Both series and parallel", "Neither"], 1),
      "Parallel",
      [
        "A voltmeter is always connected in parallel across the component.",
        "Recall voltmeter connection.",
      ],
    ),
    q1(
      "is9b-circ-11",
      "foundation",
      "A bulb lights up only when the circuit is:",
      mcq(
        ["Open", "Complete (closed)", "Made of plastic", "Connected to air"],
        1,
      ),
      "Complete (closed)",
      [
        "Current needs an unbroken path of conductor; the switch must be closed.",
        "Recall the condition for current flow.",
      ],
    ),
    q1(
      "is9b-circ-13",
      "standard",
      "Why is an ammeter always connected in series with the circuit?",
      mcq(
        [
          "So it can measure voltage",
          "So that all the current passes through it",
          "So it can be removed without breaking the circuit",
          "Because it is too heavy for parallel connection",
        ],
        1,
      ),
      "So that all the current passes through it",
      [
        "Series connection ensures the same current flows through the ammeter.",
        "Explain series placement of ammeter.",
      ],
    ),
    q1(
      "is9b-circ-14",
      "standard",
      "Two identical cells are joined end to end, positive to negative. The total voltage is:",
      mcq(["Half of one cell", "The same as one cell", "Double that of one cell", "Zero"], 2),
      "Double that of one cell",
      [
        "Cells in series add their voltages.",
        "Apply the series-cells rule.",
      ],
    ),
    q1(
      "is9b-circ-15",
      "standard",
      "A torch bulb does not light even though the switch is closed. Which is the most likely cause?",
      mcq(
        [
          "The bulb is too bright",
          "A wire is loose or the cell is flat",
          "The current is too high",
          "There are too many cells",
        ],
        1,
      ),
      "A wire is loose or the cell is flat",
      [
        "A break in the path or a dead cell stops the current.",
        "Diagnose a faulty circuit.",
      ],
    ),
    q1(
      "is9b-circ-16",
      "standard",
      "In a series circuit with two bulbs, the current through each bulb is:",
      mcq(
        [
          "Different in each bulb",
          "The same in both bulbs",
          "Zero in the second bulb",
          "Twice as large in the second bulb",
        ],
        1,
      ),
      "The same in both bulbs",
      [
        "Series circuits have one current path, so current is the same everywhere.",
        "Recall the property of series circuits.",
      ],
    ),
    q1(
      "is9b-circ-18",
      "standard",
      "The plastic coating on an electric cable is there mainly to:",
      mcq(
        [
          "Make the cable heavier",
          "Insulate the wire and prevent electric shock",
          "Conduct current better",
          "Store electrical energy",
        ],
        1,
      ),
      "Insulate the wire and prevent electric shock",
      [
        "Plastic is an insulator; it protects the user from live wires.",
        "Link coating material to safety.",
      ],
    ),
    q1(
      "is9b-circ-19",
      "standard",
      "A battery of three 1.5 V cells joined in series gives a total voltage of:",
      num(4.5, "V"),
      "4.5 V",
      [
        "3 × 1.5 V = 4.5 V (cells in series add).",
        "Add the cell voltages.",
      ],
    ),
    bq({
      key: "is9b-circ-20",
      difficulty: "standard",
      prompt:
        "State two conditions that must be met for current to flow in a simple circuit, and give one reason a circuit might fail to work.",
      answer: text([
        "closed circuit / complete path / conducting wires / energy source",
        "loose wire / dead cell / open switch / broken filament",
      ]),
      finalAnswer:
        "A complete closed conducting path with an energy source; failure if there is any break",
      steps: [
        [
          "Current needs a source of voltage and an unbroken path of conductor.",
          "State the two conditions.",
          "B1",
        ],
        [
          "A failure can be an open switch, a loose wire, a dead cell or a blown bulb filament.",
          "Give one valid reason.",
          "A1",
        ],
      ],
      notes: ["Award marks for any two correct conditions and any one valid fault."],
    }),
    q1(
      "is9b-circ-21",
      "standard",
      "Which statement about insulators is correct?",
      mcq(
        [
          "Insulators conduct current better than metals",
          "Insulators do not allow current to pass easily",
          "Insulators must be made of metal",
          "Insulators are used for the core of cables",
        ],
        1,
      ),
      "Insulators do not allow current to pass easily",
      [
        "Insulators have very high resistance and block current.",
        "Recall the definition of an insulator.",
      ],
    ),
    q1(
      "is9b-circ-23",
      "advanced",
      "A student measures the current in a circuit and finds it is zero even though the cell is new and the switch is closed. What should be checked first?",
      mcq(
        [
          "The brightness of the bulb",
          "Whether the wires and connections form a complete path",
          "The colour of the wires",
          "The temperature of the cell",
        ],
        1,
      ),
      "Whether the wires and connections form a complete path",
      [
        "Zero current means an open circuit — look for a break.",
        "Troubleshoot using the closed-circuit rule.",
      ],
    ),
    bq({
      key: "is9b-circ-24",
      difficulty: "advanced",
      prompt:
        "Explain why two bulbs connected in series in a torch may both glow less brightly than a single bulb.",
      answer: text([
        "series",
        "share the same current / voltage divided",
        "less voltage each / dimmer",
      ]),
      finalAnswer:
        "In series the cells' voltage is shared between the bulbs, so each gets less and glows dimmer",
      steps: [
        [
          "In a series circuit the same current flows through every component.",
          "Recall the series-circuit property.",
          "B1",
        ],
        [
          "The total cell voltage is divided between the two bulbs, so each bulb receives less voltage.",
          "Explain voltage sharing.",
          "M1",
        ],
        [
          "Less voltage means less power in each bulb, so both glow dimmer.",
          "Link less voltage to dimmer glow.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9b-circ-25",
      "advanced",
      "Which circuit arrangement is used in a house so that appliances can be switched on and off independently?",
      mcq(["Series", "Parallel", "A single long wire", "No circuit at all"], 1),
      "Parallel",
      [
        "Parallel branches each get full mains voltage and can be switched independently.",
        "Relate household wiring to parallel connection.",
      ],
    ),
  ],
});

const circuits2 = makeConcept({
  slug: "ohms-law-circuits-and-power",
  title: "Ohm's law, series–parallel circuits and electrical power",
  summary:
    "Apply V = IR, describe series and parallel circuit rules, and calculate electrical power and energy.",
  lesson: {
    objectives: [
      "State Ohm's law and use V = IR, I = V/R and R = V/I",
      "Compare series and parallel circuits: current, voltage and resistance rules",
      "Calculate electrical power with P = VI and energy with E = Pt",
      "Relate fuse ratings and electrical safety to current",
    ],
    explanation: [
      "Ohm's law states that the current through a conductor is directly proportional to the potential difference across it, provided temperature stays constant. It is written V = IR, where V is voltage in volts, I is current in amperes and R is resistance in ohms. Rearranged, I = V/R and R = V/I. For example, a 12 V battery across a 4 ohm resistor gives I = 12/4 = 3 A.",
      "In a series circuit there is only one path, so the current is the same everywhere, the voltages across components add up to the supply voltage, and the total resistance is the sum of the individual resistances. In a parallel circuit each branch gets the full supply voltage, the total current is the sum of the branch currents, and the total resistance is less than the smallest branch resistance — for two equal resistors R, the combined resistance is R/2.",
      "Electrical power is the rate of doing work and is measured in watts (W): P = VI. Energy used is E = Pt, often measured in kilowatt-hours (kWh) for bills: 1 kWh = 1000 W used for 1 hour. A 100 W bulb left on for 10 hours uses 1 kWh. A fuse protects a circuit by melting when the current exceeds its rating, cutting off the supply.",
    ],
    keyFacts: [
      { title: "Ohm's law", statement: "$V=IR$ (V in volts, I in amperes, R in ohms)." },
      {
        title: "Series rules",
        statement:
          "Same current everywhere; voltages add; resistances add.",
      },
      {
        title: "Parallel rules",
        statement:
          "Same voltage across each branch; currents add; total resistance is smallest.",
      },
      { title: "Power", statement: "$P=VI$ in watts." },
      {
        title: "Energy",
        statement: "$E=Pt$; 1 kWh = 1000 W for 1 hour.",
      },
    ],
    workedExample: {
      problem:
        "A 230 V mains supply is connected to a 1150 W iron. Calculate the current drawn and the resistance of the iron's element.",
      steps: [
        "$I = P/V = 1150/230 = 5$ A",
        "$R = V/I = 230/5 = 46$ ohm",
      ],
      answer: "5 A and 46 ohm",
    },
    commonMistakes: [
      "Adding resistances in parallel as if they were in series",
      "Forgetting to convert watts to kilowatts when finding kWh",
      "Using P = VI with current in milliamperes without converting",
      "Thinking voltage is the same across series components",
    ],
    realLifeLink:
      "The electricity bill at home is based on kilowatt-hours: a 60 W bulb used for 5 hours a day for a month uses about 9 kWh. Fuses in plugs melt at a set current (e.g. 13 A) to prevent fires when too many appliances are used together.",
    diagrams: [
      table(
        ["Quantity", "Series circuit", "Parallel circuit"],
        [
          ["Current", "Same everywhere", "Adds in branches"],
          ["Voltage", "Divides across components", "Same across each branch"],
          ["Total resistance", "Sum of resistances", "Less than smallest branch"],
          ["If one breaks", "Whole circuit stops", "Others keep working"],
        ],
        "Series versus parallel circuits",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Ohm's law", statement: "$V=IR$." },
    { kind: "formula", title: "Power", statement: "$P=VI$; $P=I^2R$ and $P=V^2/R$ also follow." },
    {
      kind: "formula",
      title: "Electrical energy",
      statement: "$E=Pt$; 1 kWh = 3.6 MJ.",
    },
    {
      kind: "convention",
      title: "Two equal parallel resistors",
      statement: "Combined resistance is half of one resistor.",
    },
  ],
  questions: [
    q1(
      "is9b-ohm-01",
      "foundation",
      "Ohm's law can be written as:",
      mcq(["V = IR", "P = VI", "E = Pt", "F = ma"], 0),
      "V = IR",
      ["Ohm's law relates voltage, current and resistance.", "Recall the formula."],
    ),
    q1(
      "is9b-ohm-02",
      "foundation",
      "In the formula V = IR, V stands for:",
      mcq(["Velocity", "Voltage", "Volume", "Power"], 1),
      "Voltage",
      ["V is voltage in volts, I current in amperes, R resistance in ohms.", "Identify symbols."],
    ),
    q1(
      "is9b-ohm-03",
      "foundation",
      "A resistor of 4 ohm carries a current of 3 A. The voltage across it is:",
      num(12, "V"),
      "12 V",
      ["V = IR = 3 × 4 = 12 V.", "Apply V = IR."],
    ),
    q1(
      "is9b-ohm-05",
      "foundation",
      "In a series circuit, the current is:",
      mcq(
        [
          "Different in each component",
          "The same through every component",
          "Zero in the last component",
          "Largest in the first component",
        ],
        1,
      ),
      "The same through every component",
      ["One current path means one current value.", "Recall series rule."],
    ),
    q1(
      "is9b-ohm-06",
      "foundation",
      "In a parallel circuit, the voltage across each branch is:",
      mcq(
        [
          "Shared equally",
          "The same as the supply voltage",
          "Zero in some branches",
          "Different in each branch",
        ],
        1,
      ),
      "The same as the supply voltage",
      [
        "Each parallel branch connects directly across the supply.",
        "Recall the parallel voltage rule.",
      ],
    ),
    q1(
      "is9b-ohm-07",
      "foundation",
      "Two 10 ohm resistors in series have a total resistance of:",
      num(20, "ohm"),
      "20 ohm",
      ["Series resistances add: 10 + 10 = 20 ohm.", "Add the resistances."],
    ),
    q1(
      "is9b-ohm-08",
      "foundation",
      "Two identical 10 ohm resistors connected in parallel have a total resistance of:",
      num(5, "ohm"),
      "5 ohm",
      [
        "Two equal parallel resistors give half: 10/2 = 5 ohm.",
        "Apply the equal-parallel rule.",
      ],
    ),
    q1(
      "is9b-ohm-09",
      "foundation",
      "Electrical power is measured in:",
      mcq(["Joules", "Volts", "Watts", "Ohms"], 2),
      "Watts (W)",
      ["Power is the rate of energy use, measured in watts.", "Recall the unit."],
    ),
    q1(
      "is9b-ohm-10",
      "foundation",
      "The formula for electrical power is:",
      mcq(["P = IR", "P = VI", "P = E/t only", "P = V + I"], 1),
      "P = VI",
      ["Power equals voltage times current.", "Recall the power formula."],
    ),
    q1(
      "is9b-ohm-12",
      "foundation",
      "A fuse in a plug protects the circuit by:",
      mcq(
        [
          "Increasing the current",
          "Melting and breaking the circuit when current is too high",
          "Storing charge",
          "Reducing the voltage permanently",
        ],
        1,
      ),
      "Melting and breaking the circuit when current is too high",
      [
        "The fuse wire melts at its rated current, cutting off the supply.",
        "Explain the role of a fuse.",
      ],
    ),
    q1(
      "is9b-ohm-13",
      "standard",
      "A 6 V battery is connected across a 3 ohm resistor. The current is:",
      num(2, "A"),
      "2 A",
      ["I = V/R = 6/3 = 2 A.", "Rearrange Ohm's law."],
    ),
    q1(
      "is9b-ohm-14",
      "standard",
      "Three resistors of 4 ohm, 6 ohm and 10 ohm are connected in series. The total resistance is:",
      num(20, "ohm"),
      "20 ohm",
      [
        "R total = 4 + 6 + 10 = 20 ohm.",
        "Add series resistances.",
      ],
    ),
    q1(
      "is9b-ohm-15",
      "standard",
      "A 60 W bulb is connected to the 240 V mains. The current it draws is approximately:",
      num(0.25, "A"),
      "0.25 A",
      [
        "I = P/V = 60/240 = 0.25 A.",
        "Use I = P/V from P = VI.",
      ],
    ),
    q1(
      "is9b-ohm-16",
      "standard",
      "In a series circuit, the voltages across the components:",
      mcq(
        [
          "Are all equal to the supply",
          "Add up to the supply voltage",
          "Are all zero",
          "Are always equal to each other",
        ],
        1,
      ),
      "Add up to the supply voltage",
      [
        "Voltage divides across series components; the sum equals the supply.",
        "Recall the series voltage rule.",
      ],
    ),
    q1(
      "is9b-ohm-17",
      "standard",
      "A kettle rated 2000 W runs on 240 V for 30 minutes. The energy used is:",
      num(1, "kWh"),
      "1 kWh",
      [
        "E = Pt = 2 kW × 0.5 h = 1 kWh.",
        "Convert W to kW and minutes to hours, then E = Pt.",
      ],
    ),
    q1(
      "is9b-ohm-18",
      "standard",
      "If the current through a resistor is doubled while its resistance stays the same, the voltage across it:",
      mcq(
        [
          "Halves",
          "Stays the same",
          "Doubles",
          "Becomes zero",
        ],
        2,
      ),
      "Doubles",
      [
        "From V = IR, V is directly proportional to I when R is constant.",
        "Apply Ohm's law proportionally.",
      ],
    ),
    bq({
      key: "is9b-ohm-20",
      difficulty: "standard",
      prompt:
        "A 12 V battery is connected to a resistor and a current of 0.5 A flows. Calculate the resistance of the resistor.",
      answer: num(24, "ohm"),
      finalAnswer: "24 ohm",
      steps: [
        [
          "Use Ohm's law rearranged: R = V/I.",
          "Choose the correct rearrangement.",
          "M1",
        ],
        [
          "R = 12/0.5 = 24 ohm.",
          "Substitute values and divide.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9b-ohm-21",
      "standard",
      "Which statement about parallel circuits is correct?",
      mcq(
        [
          "The current is the same in every branch",
          "The total resistance is greater than any single branch",
          "Each branch receives the full supply voltage",
          "If one branch breaks, all stop working",
        ],
        2,
      ),
      "Each branch receives the full supply voltage",
      [
        "Parallel branches are each connected directly across the supply.",
        "Recall the parallel voltage rule.",
      ],
    ),
    q1(
      "is9b-ohm-23",
      "advanced",
      "Three 6 ohm resistors are connected in parallel. The total resistance is:",
      num(2, "ohm"),
      "2 ohm",
      [
        "1/R = 1/6 + 1/6 + 1/6 = 3/6 = 1/2, so R = 2 ohm.",
        "Use the reciprocal formula for parallel resistors.",
      ],
    ),
    bq({
      key: "is9b-ohm-24",
      difficulty: "advanced",
      prompt:
        "Explain why appliances in a house are wired in parallel rather than in series.",
      answer: text([
        "full voltage",
        "independent / switched separately",
        "one appliance does not affect others",
      ]),
      finalAnswer:
        "Parallel wiring gives each appliance full mains voltage and allows independent switching",
      steps: [
        [
          "In parallel every branch gets the full 240 V supply.",
          "State the voltage advantage.",
          "B1",
        ],
        [
          "Each appliance can be switched on or off without affecting the others.",
          "Explain independent control.",
          "M1",
        ],
        [
          "In series the voltage would be shared and one open switch would cut off all appliances.",
          "Contrast with series wiring.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9b-ohm-26",
      "advanced",
      "A heater element has a resistance of 48 ohm and is connected to 240 V. The power it dissipates is:",
      num(1200, "W"),
      "1200 W",
      [
        "P = V²/R = 240²/48 = 57 600/48 = 1200 W (or I = 5 A, P = VI = 1200 W).",
        "Use P = V²/R or combine I = V/R with P = VI.",
      ],
    ),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Health and Disease                                    */
/* ================================================================== */

const disease = makeConcept({
  slug: "communicable-diseases-and-immunity",
  title: "Communicable diseases and immunity",
  summary:
    "Identify pathogens, modes of disease transmission, vectors, and explain prevention through hygiene and vaccination.",
  lesson: {
    objectives: [
      "Define a pathogen and name the main types: bacteria, viruses, protozoa and fungi",
      "Describe the main modes of transmission of communicable diseases",
      "Identify common vectors and the diseases they carry",
      "Explain immunity, vaccination, active and passive immunity",
    ],
    explanation: [
      "A pathogen is any organism or agent that causes disease. The main types are bacteria (e.g. those causing cholera and typhoid), viruses (e.g. those causing measles, HIV/AIDS and influenza), protozoa (e.g. Plasmodium causing malaria) and fungi. Some diseases are caused by toxins or worms, but bacteria, viruses and protozoa are the commonest pathogens in Grade 9 study.",
      "Communicable diseases spread from one person (or animal) to another. Modes of transmission include direct contact (touching, kissing, sexual contact), droplet infection (coughing and sneezing), contaminated food and water, contact with contaminated objects (fomites such as shared cups or door handles), and vectors — living carriers that transmit pathogens. Important vectors in Kenya include the female Anopheles mosquito (malaria), the tsetse fly (sleeping sickness) and the housefly (typhoid and cholera).",
      "Prevention combines breaking transmission routes and building immunity. Personal hygiene — handwashing with soap, covering coughs and sneezes, safe food and water, proper sewage disposal — reduces spread. Vaccination introduces weakened or killed pathogens (or their toxins) so the body makes antibodies; this is active immunity. Passive immunity comes from ready-made antibodies, e.g. antibodies in mother's milk or an antiserum injection, and is temporary. Herd immunity protects a whole community when most people are vaccinated.",
    ],
    keyFacts: [
      {
        title: "Pathogen",
        statement:
          "An organism or agent that causes disease.",
      },
      {
        title: "Vectors",
        statement:
          "Mosquito → malaria; tsetse fly → sleeping sickness; housefly → typhoid/cholera.",
      },
      {
        title: "Transmission",
        statement:
          "Contact, droplets, contaminated food/water, fomites, vectors.",
      },
      {
        title: "Active immunity",
        statement:
          "Body makes its own antibodies after vaccination or infection.",
      },
      {
        title: "Passive immunity",
        statement:
          "Ready-made antibodies received from outside; temporary.",
      },
    ],
    workedExample: {
      problem:
        "A village has an outbreak of cholera. Suggest three measures to control its spread.",
      steps: [
        "Cholera spreads through contaminated water and food, often carried by flies.",
        "Boil or chlorinate drinking water; wash hands with soap; dispose of sewage safely; cover food.",
      ],
      answer:
        "Safe water, handwashing, safe food handling and sewage disposal break the transmission chain.",
    },
    commonMistakes: [
      "Confusing a vector (carries the pathogen) with the pathogen itself",
      "Thinking all diseases are contagious — many are not",
      "Believing vaccination gives instant, permanent protection to everyone equally",
      "Saying antibiotics cure viral diseases like flu or measles",
    ],
    realLifeLink:
      "In Kenya, children receive vaccines through the Ministry of Health's immunisation programme — BCG against TB, polio drops, measles vaccine and the pentavalent vaccine. Bed nets treated with insecticide and indoor residual spraying reduce malaria by attacking the Anopheles mosquito.",
    diagrams: [
      flow(
        "Chain of disease transmission",
        [
          ["Pathogen", "The disease-causing agent, e.g. bacterium, virus or protozoan."],
          ["Reservoir", "Where the pathogen lives, e.g. an infected person or animal."],
          ["Exit", "How it leaves, e.g. coughing, faeces or mosquito bite."],
          ["Transmission", "Spread by contact, droplets, water, fomites or a vector."],
          ["Entry", "How it enters a new host, e.g. mouth, nose, skin or bite."],
          ["New host", "Where it multiplies and causes disease — the chain continues."],
        ],
        { caption: "Breaking any link stops the disease spreading." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Pathogen",
      statement: "An organism or agent that causes disease.",
    },
    {
      kind: "definition",
      title: "Vector",
      statement: "A living organism that carries and transmits a pathogen.",
    },
    {
      kind: "definition",
      title: "Immunity",
      statement: "The body's ability to resist infection.",
    },
    {
      kind: "convention",
      title: "Active vs passive",
      statement:
        "Active: body makes antibodies (vaccine/infection). Passive: receives ready-made antibodies.",
    },
  ],
  questions: [
    q1(
      "is9b-dise-01",
      "foundation",
      "A pathogen is:",
      mcq(
        [
          "A medicine that kills germs",
          "An organism or agent that causes disease",
          "A type of white blood cell",
          "A vaccine for children",
        ],
        1,
      ),
      "An organism or agent that causes disease",
      ["Recall the definition of a pathogen.", "Define pathogen."],
    ),
    q1(
      "is9b-dise-03",
      "foundation",
      "Malaria in humans is caused by:",
      mcq(
        [
          "A virus",
          "The protozoan Plasmodium",
          "A bacterium",
          "A fungus",
        ],
        1,
      ),
      "The protozoan Plasmodium",
      [
        "Plasmodium is a protozoan transmitted by the Anopheles mosquito.",
        "Recall the malaria pathogen.",
      ],
    ),
    q1(
      "is9b-dise-04",
      "foundation",
      "The vector that transmits malaria is the:",
      mcq(["Housefly", "Tsetse fly", "Female Anopheles mosquito", "Tick"], 2),
      "Female Anopheles mosquito",
      [
        "Only the female Anopheles mosquito transmits the malaria parasite.",
        "Identify the malaria vector.",
      ],
    ),
    q1(
      "is9b-dise-05",
      "foundation",
      "Sleeping sickness (African trypanosomiasis) is transmitted by the:",
      mcq(["Mosquito", "Tsetse fly", "Housefly", "Snail"], 1),
      "Tsetse fly",
      [
        "The tsetse fly carries the trypanosome parasite.",
        "Match disease to vector.",
      ],
    ),
    q1(
      "is9b-dise-06",
      "foundation",
      "A vector is best described as:",
      mcq(
        [
          "The disease-causing organism itself",
          "A living organism that carries and transmits a pathogen",
          "A type of vaccine",
          "A symptom of infection",
        ],
        1,
      ),
      "A living organism that carries and transmits a pathogen",
      [
        "Vectors transmit but do not cause the disease themselves.",
        "Recall the definition of a vector.",
      ],
    ),
    q1(
      "is9b-dise-07",
      "foundation",
      "Which is a mode of transmission of communicable diseases?",
      mcq(
        [
          "Eating a balanced diet",
          "Droplet infection from coughing",
          "Getting enough sleep",
          "Drinking clean boiled water only",
        ],
        1,
      ),
      "Droplet infection from coughing",
      [
        "Droplets from coughs and sneezes carry pathogens to new hosts.",
        "Identify a transmission route.",
      ],
    ),
    q1(
      "is9b-dise-08",
      "foundation",
      "Cholera is mainly transmitted through:",
      mcq(
        [
          "Mosquito bites",
          "Contaminated food and water",
          "Casual touch only",
          "Air fresheners",
        ],
        1,
      ),
      "Contaminated food and water",
      [
        "The cholera bacterium spreads through faecally contaminated water and food.",
        "Recall the cholera route.",
      ],
    ),
    q1(
      "is9b-dise-09",
      "foundation",
      "Vaccination works by:",
      mcq(
        [
          "Killing all germs in the body instantly",
          "Introducing weakened or killed pathogens so the body makes antibodies",
          "Replacing white blood cells",
          "Blocking all food-borne germs",
        ],
        1,
      ),
      "Introducing weakened or killed pathogens so the body makes antibodies",
      [
        "Vaccines trigger the immune system to produce antibodies without causing the disease.",
        "Explain how vaccination works.",
      ],
    ),
    q1(
      "is9b-dise-10",
      "foundation",
      "Washing hands with soap before eating helps prevent disease by:",
      mcq(
        [
          "Killing pathogens picked up from contaminated surfaces",
          "Making food taste better",
          "Increasing blood pressure",
          "Producing antibodies",
        ],
        0,
      ),
      "Killing pathogens picked up from contaminated surfaces",
      [
        "Handwashing removes or kills germs before they enter the body.",
        "Link hygiene to breaking transmission.",
      ],
    ),
    q1(
      "is9b-dise-12",
      "foundation",
      "Immunity means:",
      mcq(
        [
          "Being completely free of all germs",
          "The body's ability to resist infection",
          "A type of antibiotic",
          "A symptom of disease",
        ],
        1,
      ),
      "The body's ability to resist infection",
      ["Recall the definition of immunity.", "Define immunity."],
    ),
    q1(
      "is9b-dise-13",
      "standard",
      "Which pair correctly matches a disease with its vector?",
      mcq(
        [
          "Cholera — mosquito",
          "Malaria — housefly",
          "Sleeping sickness — tsetse fly",
          "Measles — tick",
        ],
        2,
      ),
      "Sleeping sickness — tsetse fly",
      [
        "Sleeping sickness is carried by the tsetse fly; cholera is water-borne, malaria by mosquito.",
        "Match disease to vector.",
      ],
    ),
    q1(
      "is9b-dise-14",
      "standard",
      "Passive immunity differs from active immunity because passive immunity:",
      mcq(
        [
          "Lasts a lifetime",
          "Gives ready-made antibodies and is temporary",
          "Requires vaccination",
          "Is produced by the body's own cells",
        ],
        1,
      ),
      "Gives ready-made antibodies and is temporary",
      [
        "Passive immunity (e.g. mother's milk antibodies) is borrowed protection and fades.",
        "Compare active and passive immunity.",
      ],
    ),
    q1(
      "is9b-dise-16",
      "standard",
      "Why are antibiotics useless against influenza (flu)?",
      mcq(
        [
          "Flu is caused by a virus, and antibiotics only work on bacteria",
          "Flu is not infectious",
          "Antibiotics are too expensive",
          "Flu is caused by a fungus",
        ],
        0,
      ),
      "Flu is caused by a virus; antibiotics only work on bacteria",
      [
        "Antibiotics kill bacteria, not viruses.",
        "Relate drug action to pathogen type.",
      ],
    ),
    q1(
      "is9b-dise-17",
      "standard",
      "The most effective single way to prevent malaria in endemic areas is to:",
      mcq(
        [
          "Take antibiotics daily",
          "Use insecticide-treated bed nets and clear stagnant water",
          "Drink more water",
          "Avoid all fruit",
        ],
        1,
      ),
      "Use insecticide-treated bed nets and clear stagnant water",
      [
        "Bed nets stop mosquito bites; removing breeding sites reduces mosquito numbers.",
        "Choose combined vector-control measures.",
      ],
    ),
    bq({
      key: "is9b-dise-18",
      difficulty: "standard",
      prompt:
        "State two ways in which the body's first line of defence protects it before the immune response begins.",
      answer: text([
        "skin",
        "mucus",
        "stomach acid",
        "tears / saliva",
        "cilia",
      ]),
      finalAnswer: "Any two: skin barrier, mucus, stomach acid, tears/saliva, cilia",
      steps: [
        [
          "Physical barriers like intact skin block entry of pathogens.",
          "Name a physical barrier.",
          "B1",
        ],
        [
          "Chemical/biological barriers such as stomach acid, tears, saliva or mucus trap and kill germs.",
          "Name a second barrier type.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid first-line defences."],
    }),
    q1(
      "is9b-dise-22",
      "advanced",
      "An outbreak of typhoid occurs in a town with poor sanitation. Which is the BEST explanation for its spread?",
      mcq(
        [
          "Mosquitoes breed in stagnant water",
          "Sewage contaminates water and food, which people then consume",
          "People share beds",
          "The town lacks hospitals",
        ],
        1,
      ),
      "Sewage contaminates water and food, which people then consume",
      [
        "Typhoid spreads via the faecal-oral route through contaminated water and food.",
        "Trace the typhoid transmission chain.",
      ],
    ),
    bq({
      key: "is9b-dise-23",
      difficulty: "advanced",
      prompt:
        "Explain why vaccination protects not only the vaccinated person but also the wider community.",
      answer: text([
        "fewer carriers",
        "herd immunity",
        "less spread / breaks transmission",
      ]),
      finalAnswer:
        "Vaccinated people are less likely to get or spread the disease, reducing transmission to the whole community (herd immunity)",
      steps: [
        [
          "Vaccination makes the individual immune, so they neither get the disease nor carry it.",
          "Explain individual protection.",
          "B1",
        ],
        [
          "With fewer infected people, the pathogen has fewer hosts and spreads less easily.",
          "Explain reduced transmission.",
          "M1",
        ],
        [
          "This community protection is called herd immunity and helps those who cannot be vaccinated.",
          "Name and explain the community effect.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9b-dise-24",
      "advanced",
      "A community drinks untreated river water downstream of a settlement with poor latrines. Cases of dysentery and typhoid rise. Which single intervention would most reduce both diseases?",
      mcq(
        [
          "Distributing free antibiotics",
          "Providing clean treated water and safe sanitation",
          "Vaccinating against malaria",
          "Distributing bed nets only",
        ],
        1,
      ),
      "Providing clean treated water and safe sanitation",
      [
        "Both diseases spread through contaminated water; clean water and latrines break the faecal-oral route.",
        "Choose the intervention that breaks transmission.",
      ],
    ),
    q1(
      "is9b-dise-25",
      "advanced",
      "After recovering from an infection, a person is usually immune to that same disease for some time. This is because:",
      mcq(
        [
          "The pathogen is destroyed permanently by antibiotics",
          "The immune system has produced memory cells and antibodies specific to that pathogen",
          "The skin becomes thicker",
          "The body temperature stays high",
        ],
        1,
      ),
      "The immune system produced memory cells and antibodies specific to that pathogen",
      [
        "Memory cells allow a faster, stronger response on re-exposure.",
        "Explain natural immunity after infection.",
      ],
    ),
    q1(
      "is9b-dise-26",
      "advanced",
      "Which statement about disease transmission is INCORRECT?",
      mcq(
        [
          "Houseflies can carry typhoid bacteria on their feet",
          "Malaria is spread by mosquito bites",
          "All communicable diseases need a vector",
          "Contaminated fomites can spread germs",
        ],
        2,
      ),
      "All communicable diseases need a vector",
      [
        "Many diseases spread by contact, droplets or contaminated food without any vector.",
        "Identify the false statement about vectors.",
      ],
    ),
    q1(
      "is9b-dise-27",
      "advanced",
      "A baby receives antibodies against diseases through breast milk. This is an example of:",
      mcq(["Active immunity", "Passive immunity", "Herd immunity", "Natural immunity by vaccination"], 1),
      "Passive immunity",
      [
        "Ready-made antibodies from the mother give temporary protection — passive immunity.",
        "Classify the type of immunity.",
      ],
    ),
  ],
});

const health = makeConcept({
  slug: "non-communicable-diseases-and-healthy-living",
  title: "Non-communicable diseases and healthy living",
  summary:
    "Describe the major non-communicable diseases, their risk factors, and the habits that maintain good health.",
  lesson: {
    objectives: [
      "Distinguish communicable from non-communicable diseases with examples",
      "Name common non-communicable diseases and their causes/risk factors",
      "Describe the effects of drug and substance abuse on health",
      "List healthy-living practices: diet, exercise, sleep, hygiene and medical check-ups",
    ],
    explanation: [
      "Non-communicable diseases (NCDs) are not passed from person to person. Common ones include heart disease, stroke, diabetes, cancer, hypertension (high blood pressure), asthma and arthritis. Many NCDs develop slowly and are linked to lifestyle: poor diet high in fats, sugar and salt; lack of physical exercise; smoking; excessive alcohol; and in some cases genetic factors or exposure to harmful substances.",
      "Drug and substance abuse — tobacco, alcohol, khat (miraa), cocaine, heroin and misuse of medicines — damages health. Tobacco causes lung cancer and heart disease; alcohol damages the liver and brain; khat and other stimulants cause dependence and mental health problems. NCDs are also linked to accidents: careless handling of electricity, fire, sharp objects and vehicles causes injuries that can be reduced by following safety rules.",
      "Healthy living reduces the risk of both communicable and non-communicable diseases. A balanced diet rich in vegetables, fruits and whole grains with limited fats, sugar and salt keeps the body strong. Regular exercise keeps the heart and muscles fit; adequate sleep and rest allow the body to repair itself. Personal and environmental hygiene prevents infection, while regular medical check-ups detect diseases early when they are easier to treat. Avoiding tobacco, drugs and excessive alcohol is one of the most important health choices a person can make.",
    ],
    keyFacts: [
      {
        title: "NCD examples",
        statement:
          "Heart disease, stroke, diabetes, cancer, hypertension, asthma.",
      },
      {
        title: "Risk factors",
        statement:
          "Poor diet, lack of exercise, smoking, alcohol, genetics.",
      },
      {
        title: "Substance abuse",
        statement:
          "Tobacco → cancer/heart disease; alcohol → liver damage; khat → dependence.",
      },
      {
        title: "Healthy living",
        statement:
          "Balanced diet, exercise, sleep, hygiene, check-ups, no drugs.",
      },
    ],
    workedExample: {
      problem:
        "A family wants to reduce their risk of heart disease. Suggest four lifestyle changes.",
      steps: [
        "Identify risk factors: fatty diet, no exercise, smoking, stress.",
        "Eat balanced low-fat meals; exercise regularly; stop smoking; manage stress and see a doctor for check-ups.",
      ],
      answer:
        "Balanced diet, regular exercise, no smoking and regular health checks.",
    },
    commonMistakes: [
      "Thinking NCDs are caused only by germs",
      "Believing all drugs are medicines — many are harmful when abused",
      "Assuming young people cannot get NCDs — risk starts with lifestyle habits early",
      "Confusing drug dependence (addiction) with allergy",
    ],
    realLifeLink:
      "Kenya's Ministry of Health runs campaigns against tobacco and alcohol, promotes exclusive breastfeeding for six months, and recommends immunisation and regular check-ups. Road safety campaigns and first-aid training reduce injuries, which are a major cause of disability.",
    diagrams: [
      table(
        ["Disease", "Type", "Main cause/risk factor"],
        [
          ["Malaria", "Communicable", "Mosquito bite (vector)"],
          ["Heart disease", "Non-communicable", "Poor diet, smoking, lack of exercise"],
          ["Diabetes", "Non-communicable", "Obesity, poor diet, inactivity"],
          ["Lung cancer", "Non-communicable", "Smoking tobacco"],
          ["Tuberculosis", "Communicable", "Bacterium spread by droplets"],
        ],
        "Comparing communicable and non-communicable diseases",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Non-communicable disease",
      statement:
        "A disease not spread from person to person, often linked to lifestyle.",
    },
    {
      kind: "definition",
      title: "Risk factor",
      statement:
        "A condition or habit that increases the chance of developing a disease.",
    },
    {
      kind: "definition",
      title: "Drug abuse",
      statement:
        "Misuse of substances (legal or illegal) that harms health or causes dependence.",
    },
  ],
  questions: [
    q1(
      "is9b-hlt-01",
      "foundation",
      "A non-communicable disease is one that:",
      mcq(
        [
          "Spreads through mosquitoes",
          "Is not passed from person to person",
          "Is always caused by bacteria",
          "Always needs a vaccine",
        ],
        1,
      ),
      "Is not passed from person to person",
      ["NCDs cannot be transmitted between people.", "Recall the definition."],
    ),
    q1(
      "is9b-hlt-03",
      "foundation",
      "Smoking tobacco is most strongly linked to which disease?",
      mcq(
        ["Diabetes", "Lung cancer", "Malaria", "Typhoid"],
        1,
      ),
      "Lung cancer",
      [
        "Tobacco smoke contains carcinogens that cause lung cancer and heart disease.",
        "Link tobacco to its main disease.",
      ],
    ),
    q1(
      "is9b-hlt-04",
      "foundation",
      "A balanced diet should include plenty of:",
      mcq(
        [
          "Fats and sugar only",
          "Vegetables, fruits and whole grains",
          "Soft drinks and sweets",
          "Only meat and milk",
        ],
        1,
      ),
      "Vegetables, fruits and whole grains",
      [
        "A balanced diet is rich in plant foods and moderate in fats, sugar and salt.",
        "Recall the components of a balanced diet.",
      ],
    ),
    q1(
      "is9b-hlt-05",
      "foundation",
      "Regular physical exercise helps to:",
      mcq(
        [
          "Weaken the heart",
          "Keep the heart, muscles and body fit",
          "Cause heart disease",
          "Replace the need for food",
        ],
        1,
      ),
      "Keep the heart, muscles and body fit",
      [
        "Exercise strengthens the heart and reduces NCD risk.",
        "State the benefit of exercise.",
      ],
    ),
    q1(
      "is9b-hlt-06",
      "foundation",
      "Excessive use of alcohol mainly damages the:",
      mcq(["Liver", "Skin only", "Hair", "Nails"], 0),
      "Liver",
      [
        "The liver breaks down alcohol; heavy drinking scars and damages it.",
        "Identify the main organ damaged by alcohol.",
      ],
    ),
    q1(
      "is9b-hlt-07",
      "foundation",
      "Drug dependence (addiction) means:",
      mcq(
        [
          "Using a medicine once",
          "Being unable to stop using a substance despite harm",
          "Being allergic to a drug",
          "Taking medicine on schedule",
        ],
        1,
      ),
      "Being unable to stop using a substance despite harm",
      [
        "Addiction is compulsive use of a substance despite negative consequences.",
        "Recall the meaning of dependence.",
      ],
    ),
    q1(
      "is9b-hlt-08",
      "foundation",
      "Which is a healthy-living practice?",
      mcq(
        [
          "Skipping meals regularly",
          "Getting adequate sleep and rest",
          "Smoking occasionally",
          "Drinking alcohol daily",
        ],
        1,
      ),
      "Getting adequate sleep and rest",
      [
        "Sleep allows the body to repair and rebuild tissues.",
        "Choose the healthy practice.",
      ],
    ),
    q1(
      "is9b-hlt-10",
      "foundation",
      "Regular medical check-ups are important because they:",
      mcq(
        [
          "Replace healthy eating",
          "Detect diseases early when treatment is easier",
          "Cause diseases",
          "Are only needed after old age",
        ],
        1,
      ),
      "Detect diseases early when treatment is easier",
      [
        "Early detection improves the chance of successful treatment.",
        "State the purpose of check-ups.",
      ],
    ),
    q1(
      "is9b-hlt-12",
      "foundation",
      "Which substance is most likely to damage the liver when abused?",
      mcq(["Water", "Alcohol", "Orange juice", "Milk"], 1),
      "Alcohol",
      [
        "The liver metabolises alcohol; abuse causes cirrhosis.",
        "Identify the hepatotoxic substance.",
      ],
    ),
    q1(
      "is9b-hlt-13",
      "standard",
      "A risk factor is best defined as:",
      mcq(
        [
          "A cure for disease",
          "A condition or habit that increases the chance of developing a disease",
          "A type of pathogen",
          "A medical instrument",
        ],
        1,
      ),
      "A condition or habit that increases the chance of developing a disease",
      ["Recall the definition of a risk factor.", "Define risk factor."],
    ),
    q1(
      "is9b-hlt-14",
      "standard",
      "Which set lists only risk factors for heart disease?",
      mcq(
        [
          "Smoking, fatty diet, lack of exercise",
          "Vaccination, handwashing, bed nets",
          "Malaria, cholera, typhoid",
          "Sleep, water, vegetables",
        ],
        0,
      ),
      "Smoking, fatty diet, lack of exercise",
      [
        "These lifestyle factors raise heart-disease risk; the others are not risk factors.",
        "Identify genuine risk factors.",
      ],
    ),
    q1(
      "is9b-hlt-15",
      "standard",
      "Khat (miraa) abuse is dangerous mainly because it can cause:",
      mcq(
        [
          "Immediate death in all users",
          "Dependence, mental health problems and damage to the body",
          "Perfect health",
          "Immunity to malaria",
        ],
        1,
      ),
      "Dependence, mental health problems and damage to the body",
      [
        "Khat is a stimulant that causes addiction and harms health.",
        "State the effects of khat abuse.",
      ],
    ),
    q1(
      "is9b-hlt-16",
      "standard",
      "Why are accidents classified as a health problem?",
      mcq(
        [
          "They are caused by germs",
          "They cause injury, disability and death, often from unsafe practices",
          "They only affect animals",
          "They cannot be prevented",
        ],
        1,
      ),
      "They cause injury, disability and death from unsafe practices",
      [
        "Accidents injure people; following safety rules prevents many.",
        "Explain accidents as a health issue.",
      ],
    ),
    q1(
      "is9b-hlt-18",
      "standard",
      "Which pair correctly contrasts communicable and non-communicable diseases?",
      mcq(
        [
          "Malaria — heart disease",
          "Cholera — diabetes",
          "Both are caused by viruses",
          "Both spread through water",
        ],
        1,
      ),
      "Cholera (communicable) — diabetes (non-communicable)",
      [
        "Cholera spreads through contaminated water; diabetes is a lifestyle-related NCD.",
        "Pair one disease of each type.",
      ],
    ),
    bq({
      key: "is9b-hlt-20",
      difficulty: "standard",
      prompt:
        "A person smokes cigarettes daily and eats mostly fried food. Name two non-communicable diseases they risk developing and explain why.",
      answer: text([
        "lung cancer / heart disease",
        "high blood pressure / obesity",
        "smoking / fatty diet",
      ]),
      finalAnswer:
        "Any two NCDs linked to smoking and poor diet, with reasons",
      steps: [
        [
          "Smoking causes lung cancer and heart disease; fried fatty food raises blood pressure and obesity risk.",
          "Match habits to diseases.",
          "B1",
        ],
        [
          "Explain that these habits are risk factors, not germs, so the diseases are non-communicable.",
          "Link habits to NCD nature.",
          "A1",
        ],
      ],
      notes: ["Accept any two correctly linked NCDs with reasons."],
    }),
    q1(
      "is9b-hlt-21",
      "standard",
      "Which is the BEST first step in treating a minor burn at home?",
      mcq(
        [
          "Apply butter or oil",
          "Cool the burn with running water",
          "Cover it with a plastic bag",
          "Rub it with soil",
        ],
        1,
      ),
      "Cool the burn with running water",
      [
        "Cool running water reduces heat damage; oils and dirt worsen burns.",
        "Recall basic first aid for burns.",
      ],
    ),
    q1(
      "is9b-hlt-23",
      "advanced",
      "Why do NCDs often appear in adulthood even though the unhealthy habits began in childhood?",
      mcq(
        [
          "NCDs are genetic and cannot be influenced",
          "Damage from risk factors accumulates slowly over many years",
          "Children cannot have NCDs at all",
          "NCDs are caused by one infection",
        ],
        1,
      ),
      "Damage from risk factors accumulates slowly over many years",
      [
        "Lifestyle damage builds up gradually; symptoms often show later in life.",
        "Explain the long latency of NCDs.",
      ],
    ),
    bq({
      key: "is9b-hlt-24",
      difficulty: "advanced",
      prompt:
        "Explain why drug abuse is considered both a health problem and a social problem.",
      answer: text([
        "damages health",
        "dependence / addiction",
        "crime / family breakdown / lost productivity",
      ]),
      finalAnswer:
        "It harms the user's health and causes dependence, while also driving crime, family breakdown and lost productivity",
      steps: [
        [
          "Drugs damage organs such as the liver and brain and cause dependence.",
          "State the health effects.",
          "B1",
        ],
        [
          "Addiction leads to loss of income, crime to fund habits, broken families and reduced community productivity.",
          "State the social effects.",
          "M1",
        ],
        [
          "Because it affects both the individual and society, it is both a health and a social problem.",
          "Link to the 'both' in the prompt.",
          "A1",
        ],
      ],
    }),
    q1(
      "is9b-hlt-25",
      "advanced",
      "A community has rising cases of hypertension and diabetes. Which single most effective public-health measure should be promoted?",
      mcq(
        [
          "Mass vaccination against flu",
          "Health education on balanced diet, exercise and reduced salt/sugar",
          "Free distribution of antibiotics",
          "More mosquito nets",
        ],
        1,
      ),
      "Health education on balanced diet, exercise and reduced salt/sugar",
      [
        "These NCDs are lifestyle-driven; changing diet and activity addresses the root cause.",
        "Choose the measure targeting the cause.",
      ],
    ),
    q1(
      "is9b-hlt-26",
      "advanced",
      "Which statement BEST explains why communicable and non-communicable diseases need different prevention strategies?",
      mcq(
        [
          "Both are caused by the same pathogens",
          "Communicable diseases spread between people, so hygiene/vaccines work; NCDs come from lifestyle, so diet/exercise work",
          "NCDs can be cured by antibiotics",
          "Communicable diseases are always fatal",
        ],
        1,
      ),
      "Different causes demand different prevention: hygiene/vaccines for communicable, lifestyle change for NCDs",
      [
        "Prevention must match the cause of the disease.",
        "Compare prevention strategies.",
      ],
    ),
    q1(
      "is9b-hlt-27",
      "advanced",
      "A student argues: 'I am young and healthy, so I do not need to worry about heart disease.' The BEST response is:",
      mcq(
        [
          "Agree — NCDs only affect the elderly",
          "Disagree — risk factors like smoking and poor diet start damage early, and prevention is easier than cure",
          "Disagree — heart disease is contagious",
          "Agree — exercise is useless",
        ],
        1,
      ),
      "Disagree — risk factors start damage early; prevention is better than cure",
      [
        "NCD risk accumulates from young habits; early healthy choices protect later life.",
        "Evaluate the claim about NCD timing.",
      ],
    ),
  ],
});

/* ================================================================== */
/* Strand export                                                        */
/* ================================================================== */

export const integratedScience9ExpandB: StrandSeed = {
  slug: "electricity-and-health",
  title: "Electricity and Health",
  subStrands: [
    {
      slug: "electricity",
      title: "Electricity",
      description:
        "Simple circuits, Ohm's law, series and parallel circuits, and electrical power.",
      concepts: [circuits, circuits2],
    },
    {
      slug: "health-and-disease",
      title: "Health and Disease",
      description:
        "Communicable and non-communicable diseases, immunity, and healthy living.",
      concepts: [disease, health],
    },
  ],
};
