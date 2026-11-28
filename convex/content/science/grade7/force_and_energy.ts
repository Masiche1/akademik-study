import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { IMG, flow, img, makeConcept, s, sim, table, vq } from "../_helpers.ts";

/* Grade 7 Integrated Science, Strand 4: Force and Energy.
 * Sub-strands: electrical energy, magnetism.
 * Circuit model: each cell 1.5 V (cells in series), each bulb 3 ohms. */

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

/** Frozen circuit diagram for questions (results hidden). */
const circuitQ = (
  cells: number,
  bulbs: number,
  arrangement: "series" | "parallel",
  switchClosed = true,
) =>
  sim(
    {
      kind: "circuit",
      cells,
      bulbs,
      arrangement,
      switchClosed,
      hideResult: true,
    },
    { interactive: false },
  );

const sourcesPhoto = img(
  IMG.energySources,
  "A solar panel on a Kenyan home, a wind turbine and a hydroelectric dam",
  "Solar, wind and hydro are three sources of electricity in Kenya.",
);
const magnetsPhoto = img(
  IMG.magnets,
  "A bar magnet with iron filings showing its field pattern, a compass and a horseshoe magnet",
  "A bar magnet, its field pattern in iron filings, a compass and a horseshoe magnet.",
);

/* ------------------------------------------------------------------ */
/* Electrical energy                                                   */
/* ------------------------------------------------------------------ */

const hydroFlow = flow(
  "How hydroelectric power reaches a home",
  [
    [
      "Water stored in dam",
      "Water behind the dam at Masinga or Seven Forks is high up and has stored (potential) energy.",
    ],
    [
      "Flows down penstock",
      "Water rushes down a large pipe called a penstock, changing stored energy into movement energy.",
    ],
    [
      "Turns the turbine",
      "The fast water hits the blades of a turbine and makes it spin.",
    ],
    [
      "Generator makes electricity",
      "The turbine spins a generator, which changes movement energy into electrical energy.",
    ],
    [
      "Transformer steps up",
      "A transformer raises the voltage so electricity can travel far with little loss.",
    ],
    [
      "Transmission lines",
      "Tall pylons carry the high-voltage electricity across the country.",
    ],
    [
      "Step-down transformer",
      "Near towns, transformers lower the voltage to a safe level for use.",
    ],
    [
      "Home",
      "Wires bring the mains electricity to your sockets, lights and appliances.",
    ],
  ],
  { caption: "Follow the energy from the dam to your home." },
);

const torchFlow = flow(
  "Energy changes in a torch",
  [
    [
      "Chemical energy in cells",
      "The dry cells store energy in chemicals inside them.",
    ],
    [
      "Electrical energy",
      "When the switch is closed, the chemical energy is changed into electrical energy that moves round the circuit.",
    ],
    [
      "Light and heat",
      "The bulb changes the electrical energy into light energy and some unwanted heat energy.",
    ],
  ],
  { caption: "Chemical to electrical to light and heat." },
);

const sourcesAndCircuits = makeConcept({
  slug: "sources-and-simple-circuits",
  title: "Sources of electricity and simple circuits",
  summary:
    "Name the sources of electricity used in Kenya, draw circuit symbols, and tell a complete circuit from an open circuit.",
  lesson: {
    objectives: [
      "Name sources of electricity: cells, batteries, mains, solar, hydro, geothermal and wind",
      "Draw and recognise the symbols for a cell, battery, switch, bulb, wires, ammeter and voltmeter",
      "Tell a complete circuit from an open circuit",
    ],
    explanation: [
      "Electricity is a form of energy that we can change into light, heat, sound and movement. A cell changes chemical energy into electrical energy. Two or more cells joined together make a battery. Cells and batteries are used in torches, radios and remote controls.",
      "Most homes in Kenya use mains electricity from the national grid. Kenya makes this electricity in several ways: hydroelectric power from falling water at Seven Forks and Masinga dams, geothermal power from underground steam at Olkaria near Naivasha, wind power at the Lake Turkana wind farm, and solar power from panels that change sunlight into electricity. Solar, hydro, geothermal and wind are renewable because they do not run out.",
      "Electricians draw circuits using symbols so that diagrams are quick and clear. A cell is drawn as one long thin line and one short thick line. A battery is two or more cells together. A bulb is a circle with a cross inside. A switch is a gap in the line with a small lever. Wires are straight lines. An ammeter is a circle with the letter A and measures current. A voltmeter is a circle with the letter V and measures voltage.",
      "A complete (closed) circuit is an unbroken path from one end of the cell round to the other end. Electric current flows and the bulb lights. An open circuit has a break, for example when the switch is open or a wire is loose, so no current flows and the bulb stays off.",
    ],
    keyFacts: [
      {
        title: "Cell and battery",
        statement:
          "A cell changes chemical energy to electrical energy. A battery is two or more cells joined.",
      },
      {
        title: "Complete circuit",
        statement: "An unbroken path lets current flow and the bulb lights.",
      },
      {
        title: "Open circuit",
        statement:
          "A break in the path stops the current and the bulb stays off.",
      },
    ],
    workedExample: {
      problem:
        "A learner joins a cell, a bulb and a closed switch with wires. Will the bulb light? What happens if the switch is opened?",
      diagram: circuitQ(1, 1, "series", true),
      steps: [
        "With the switch closed the path is unbroken, so the circuit is complete.",
        "Current flows and the bulb lights.",
        "When the switch is opened, the path has a gap. The circuit is open, no current flows and the bulb goes off.",
      ],
      answer:
        "The bulb lights when the switch is closed and goes off when it is opened",
    },
    commonMistakes: [
      "Thinking the bulb will light if only one wire joins it to the cell; a full loop is needed",
      "Mixing up the ammeter (A, measures current) and the voltmeter (V, measures voltage)",
      "Believing a cell and a battery are the same thing; a battery is several cells",
    ],
    realLifeLink:
      "The lights in a Nairobi home may be powered by geothermal steam from Olkaria, while a torch in a village uses dry cells. Both need a complete circuit.",
    diagrams: [
      sim(
        {
          kind: "circuit",
          cells: 1,
          bulbs: 1,
          arrangement: "series",
          switchClosed: true,
        },
        { caption: "Open and close the switch and watch the bulb." },
      ),
      sourcesPhoto,
      hydroFlow,
      torchFlow,
      table(
        ["Component", "What it does"],
        [
          ["Cell", "Supplies electrical energy"],
          ["Battery", "Two or more cells joined"],
          ["Switch", "Opens or closes the circuit"],
          ["Bulb", "Changes electrical energy to light"],
          ["Ammeter", "Measures current"],
          ["Voltmeter", "Measures voltage"],
        ],
        "Circuit components",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Complete circuit",
      statement: "A closed, unbroken path round which current can flow.",
    },
    {
      kind: "definition",
      title: "Open circuit",
      statement: "A circuit with a break, so no current flows.",
    },
    {
      kind: "convention",
      title: "Meters",
      statement:
        "An ammeter (A) measures current; a voltmeter (V) measures voltage.",
    },
  ],
  questions: [
    vq({
      key: "sci7-elec-1",
      difficulty: "foundation",
      prompt:
        "Which of these sources of electricity in Kenya is found at Olkaria near Naivasha?",
      diagram: sourcesPhoto,
      answer: mcq(
        [
          "Wind power",
          "Geothermal power",
          "Hydroelectric power",
          "Solar power",
        ],
        1,
      ),
      finalAnswer: "Geothermal power",
      steps: [
        s(
          "Olkaria uses steam from underground heat",
          "This is geothermal energy.",
          "B1",
        ),
      ],
      notes: [
        "Wind power is at Lake Turkana; hydro is at Seven Forks and Masinga.",
      ],
    }),
    vq({
      key: "sci7-elec-2",
      difficulty: "foundation",
      prompt:
        "Study the table of components. Which component measures electric current (the cell marked ?)?",
      diagram: table(
        ["Component", "Measures"],
        [
          ["Voltmeter", "Voltage"],
          ["?", "Current"],
        ],
      ),
      answer: text("ammeter", "an ammeter", "the ammeter"),
      finalAnswer: "Ammeter",
      steps: [
        s(
          "Current is measured by an ammeter, drawn as a circle with A",
          "Recall the meters.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-elec-3",
      difficulty: "standard",
      prompt:
        "A circuit has a cell, a bulb and an open switch, as shown. What happens to the bulb?",
      diagram: circuitQ(1, 1, "series", false),
      answer: mcq(
        [
          "It lights brightly",
          "It lights dimly",
          "It does not light",
          "It blows",
        ],
        2,
      ),
      finalAnswer: "It does not light",
      steps: [
        s(
          "The open switch leaves a gap in the path",
          "The circuit is open.",
          "M1",
        ),
        s("No current flows, so the bulb stays off", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci7-elec-4",
      difficulty: "standard",
      prompt:
        "Study the flow chart of energy changes in a torch. What is the missing step (marked ?)?",
      diagram: flow("Energy changes in a torch", [
        [
          "Chemical energy in cells",
          "The dry cells store energy in chemicals inside them.",
        ],
        ["?"],
        ["Light and heat", "The bulb gives out light and some heat."],
      ]),
      answer: mcq(
        ["Sound energy", "Electrical energy", "Wind energy", "Magnetic energy"],
        1,
      ),
      finalAnswer: "Electrical energy",
      steps: [
        s(
          "Chemical energy in the cells is changed to electrical energy",
          "The cells drive current round the circuit.",
          "M1",
        ),
        s(
          "The bulb then changes it to light and heat",
          "So the missing step is electrical energy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-elec-5",
      difficulty: "standard",
      prompt:
        "In the flow chart of hydroelectric power, which part changes the movement energy of the spinning turbine into electrical energy?",
      diagram: flow("Hydroelectric power", [
        ["Water stored in dam", "Water high up has stored energy."],
        ["Flows down penstock", "Water rushes down a large pipe."],
        ["Turns the turbine", "Fast water spins the turbine blades."],
        ["?"],
        ["Transmission lines", "Pylons carry the electricity to towns."],
      ]),
      answer: mcq(["Penstock", "Dam", "Generator", "Pylon"], 2),
      finalAnswer: "Generator",
      steps: [
        s(
          "The turbine spins a generator",
          "The generator changes movement energy into electrical energy.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-elec-6",
      difficulty: "advanced",
      prompt:
        "Arrange these hydroelectric steps in the correct order: A. Generator makes electricity, B. Water flows down the penstock, C. Transformer steps up the voltage, D. Turbine spins. Which option is correct?",
      answer: mcq(["B, D, A, C", "D, B, A, C", "B, A, D, C", "A, B, D, C"], 0),
      finalAnswer: "B, D, A, C",
      steps: [
        s(
          "Water flows down the penstock first",
          "It carries the water to the turbine.",
          "B1",
        ),
        s(
          "The water spins the turbine, which turns the generator",
          "Movement energy is passed on.",
          "M1",
        ),
        s(
          "The transformer then steps up the voltage for transmission",
          "Order: B, D, A, C.",
          "A1",
        ),
      ],
    }),
  ],
});

const seriesParallelSafety = makeConcept({
  slug: "series-parallel-and-safety",
  title: "Series and parallel circuits, conductors and safety",
  summary:
    "Compare series and parallel circuits, sort conductors and insulators, and follow electrical safety rules at home.",
  lesson: {
    objectives: [
      "Describe series and parallel circuits and compare bulb brightness",
      "Explain what happens when one bulb blows in each type of circuit",
      "Classify materials as conductors or insulators and state safety rules at home",
    ],
    explanation: [
      "In a series circuit the components are joined one after another in a single loop. The same current passes through all of them. If one bulb blows, the loop is broken and all the bulbs go off. Adding more bulbs shares the voltage, so each bulb gets dimmer. Cells joined in series add their voltages: three cells of 1.5 V give $4.5$ V.",
      "In a parallel circuit the bulbs are on separate branches. Each branch gets the full voltage of the cells, so each bulb is as bright as a single bulb. If one bulb blows, the other branches stay complete and the other bulbs stay on. This is why house lights are wired in parallel.",
      "A conductor lets electric current pass easily. Metals such as copper, aluminium and iron, and graphite, are conductors. An insulator does not let current pass easily. Plastic, rubber, wood, glass and dry cloth are insulators. Electric wires are copper inside to carry current and plastic outside for safety.",
      "Electricity can shock, burn and start fires. Never touch bare wires or sockets, never touch switches with wet hands, and never overload a socket with many plugs. Use a fuse or circuit breaker, replace damaged cables, keep water away from appliances, and call a qualified electrician for repairs. Never fly kites near power lines.",
    ],
    keyFacts: [
      {
        title: "Series",
        statement:
          "One loop. One blown bulb switches all off. More bulbs means dimmer bulbs.",
      },
      {
        title: "Parallel",
        statement:
          "Separate branches. Each bulb gets full voltage. One blown bulb does not affect the others.",
      },
      {
        title: "Conductors and insulators",
        statement: "Metals conduct; plastic, rubber, wood and glass insulate.",
      },
    ],
    workedExample: {
      problem:
        "Two identical bulbs are joined to one cell. Compare the brightness when they are in series and in parallel.",
      diagram: circuitQ(1, 2, "parallel"),
      steps: [
        "In series the two bulbs share the 1.5 V, so each gets 0.75 V and is dim.",
        "In parallel each bulb gets the full 1.5 V, so each is as bright as a single bulb on that cell.",
        "So the parallel bulbs are brighter.",
      ],
      answer: "Parallel bulbs are brighter than series bulbs",
    },
    commonMistakes: [
      "Saying that in a parallel circuit the bulbs share the voltage; each gets the full voltage",
      "Thinking one blown bulb in a parallel circuit switches the others off",
      "Forgetting that water makes electrical accidents more likely",
    ],
    realLifeLink:
      "House lights in Kenya are wired in parallel so one blown bulb does not put the whole house in darkness. Electric cables use copper inside and plastic outside for safety.",
    diagrams: [
      sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 2,
          arrangement: "series",
          switchClosed: true,
        },
        {
          caption:
            "Series: the bulbs share the voltage. Change to parallel in the controls and compare.",
        },
      ),
      sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 2,
          arrangement: "parallel",
          switchClosed: true,
        },
        {
          caption: "Parallel: each bulb gets the full voltage and is brighter.",
        },
      ),
      table(
        ["Material", "Type"],
        [
          ["Copper", "Conductor"],
          ["Iron nail", "Conductor"],
          ["Plastic ruler", "Insulator"],
          ["Rubber", "Insulator"],
          ["Wood", "Insulator"],
          ["Graphite (pencil lead)", "Conductor"],
        ],
        "Conductors and insulators",
      ),
      flow("Safe way to replace a blown bulb", [
        [
          "Switch off",
          "Turn off the switch so the circuit is open and no current flows.",
        ],
        [
          "Let bulb cool",
          "A used bulb can be hot enough to burn your fingers.",
        ],
        [
          "Dry hands, stand on dry floor",
          "Water conducts electricity and raises the risk of shock.",
        ],
        [
          "Replace bulb",
          "Unscrew the old bulb and screw in a new one of the correct type.",
        ],
        ["Switch on", "Close the switch and check the bulb lights."],
      ]),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Series circuit",
      statement:
        "One loop; the voltage is shared between bulbs; one break stops everything.",
    },
    {
      kind: "property",
      title: "Parallel circuit",
      statement:
        "Separate branches; each bulb gets the full voltage; other branches work if one fails.",
    },
    {
      kind: "definition",
      title: "Conductor and insulator",
      statement: "A conductor lets current pass easily; an insulator does not.",
    },
  ],
  questions: [
    vq({
      key: "sci7-circ-1",
      difficulty: "foundation",
      prompt:
        "Three 1.5 V cells are joined in series with one bulb, as shown. What is the total voltage of the cells?",
      diagram: circuitQ(3, 1, "series"),
      answer: num(4.5, "V"),
      finalAnswer: "4.5 V",
      steps: [
        s(
          "Cells in series add their voltages",
          "Add the voltage of each cell.",
          "M1",
        ),
        s("$3\\times1.5=4.5$ V", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "sci7-circ-2",
      difficulty: "foundation",
      prompt:
        "Two identical bulbs are joined to one cell. Which arrangement makes the bulbs brighter?",
      diagram: circuitQ(1, 2, "parallel"),
      answer: mcq(
        ["Series", "Parallel", "Both the same", "Neither will light"],
        1,
      ),
      finalAnswer: "Parallel",
      steps: [
        s(
          "In parallel each bulb gets the full voltage",
          "In series the voltage is shared.",
          "M1",
        ),
        s("So parallel bulbs are brighter", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci7-circ-3",
      difficulty: "standard",
      prompt:
        "In the series circuit shown, one of the two bulbs blows. What happens to the other bulb?",
      diagram: circuitQ(2, 2, "series"),
      answer: mcq(
        [
          "It gets brighter",
          "It stays the same",
          "It goes off",
          "It blows too",
        ],
        2,
      ),
      finalAnswer: "It goes off",
      steps: [
        s(
          "In series there is only one loop",
          "A blown bulb breaks the loop.",
          "M1",
        ),
        s("No current flows, so the other bulb goes off", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci7-circ-4",
      difficulty: "standard",
      prompt:
        "In the parallel circuit shown, one bulb blows. What happens to the other bulb?",
      diagram: circuitQ(2, 2, "parallel"),
      answer: mcq(
        ["It goes off", "It stays on", "It gets dimmer", "It explodes"],
        1,
      ),
      finalAnswer: "It stays on",
      steps: [
        s(
          "Each bulb is on its own branch",
          "The other branch is still a complete circuit.",
          "M1",
        ),
        s("Current still flows through it", "So it stays on.", "A1"),
      ],
    }),
    vq({
      key: "sci7-circ-5",
      difficulty: "standard",
      prompt:
        "Study the table. What type of material is rubber (the cell marked ?)?",
      diagram: table(
        ["Material", "Type"],
        [
          ["Copper", "Conductor"],
          ["Rubber", "?"],
          ["Iron nail", "Conductor"],
        ],
      ),
      answer: mcq(
        ["Conductor", "Insulator", "Magnet", "Source of electricity"],
        1,
      ),
      finalAnswer: "Insulator",
      steps: [
        s(
          "Rubber does not allow current to pass easily",
          "This is the property of an insulator.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-circ-6",
      difficulty: "advanced",
      prompt:
        "A learner replaces a blown bulb. In the flow chart, which step should come first (marked ?)?",
      diagram: flow("Replacing a blown bulb safely", [
        ["?", "Make sure no current can flow before touching the bulb holder."],
        ["Let bulb cool", "A used bulb can burn your fingers."],
        ["Replace bulb", "Unscrew the old bulb and fit a new one."],
        ["Switch on", "Close the switch and check the bulb lights."],
      ]),
      answer: mcq(
        [
          "Switch on",
          "Touch the bulb with wet hands",
          "Switch off",
          "Add more bulbs",
        ],
        2,
      ),
      finalAnswer: "Switch off",
      steps: [
        s(
          "Switching off opens the circuit",
          "No current can then shock you.",
          "M1",
        ),
        s("Switch off is the first safety step", "Conclusion.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Magnetism                                                           */
/* ------------------------------------------------------------------ */

const magnetsAndFields = makeConcept({
  slug: "magnetic-materials-poles-and-fields",
  title: "Magnetic materials, poles and fields",
  summary:
    "Sort magnetic and non-magnetic materials, state the law of magnetism and describe magnetic field patterns.",
  lesson: {
    objectives: [
      "Classify materials as magnetic or non-magnetic",
      "State the law of magnetism and identify poles",
      "Describe the magnetic field pattern of a bar magnet using iron filings and a plotting compass",
    ],
    explanation: [
      "A magnet attracts some materials. Magnetic materials are attracted by a magnet: iron, steel, nickel and cobalt. Non-magnetic materials are not attracted: wood, plastic, glass, paper, copper, aluminium and rubber. Remember that not all metals are magnetic. Copper and aluminium are metals but are non-magnetic.",
      "Every magnet has two poles, a north-seeking pole (N) and a south-seeking pole (S). The poles are where the magnetic force is strongest, near the ends. A magnet that is free to swing, such as a compass needle, settles pointing north and south. You can never get a single pole: if you break a magnet in two, each piece becomes a smaller magnet with its own N and S poles.",
      "The law of magnetism says that like poles repel and unlike poles attract. Two north poles push apart; a north and south pole pull together. Repulsion is the only sure test for a magnet, because a magnet attracts both a magnet's unlike pole and an unmagnetised piece of iron.",
      "The magnetic field is the space around a magnet where its force can be felt. Sprinkle iron filings on paper over a bar magnet and tap it, and the filings form curved lines that are closest together at the poles, where the field is strongest. A plotting compass placed near the magnet points along the field lines. By convention the field lines run from the north pole to the south pole outside the magnet.",
    ],
    keyFacts: [
      {
        title: "Magnetic materials",
        statement: "Iron, steel, nickel and cobalt are attracted by magnets.",
      },
      {
        title: "Law of magnetism",
        statement: "Like poles repel; unlike poles attract.",
      },
      {
        title: "Field lines",
        statement:
          "They run from N to S outside the magnet and are closest at the poles.",
      },
    ],
    workedExample: {
      problem:
        "The north pole of one bar magnet is brought near the north pole of another. What happens, and why?",
      diagram: table(
        ["Pole 1", "Pole 2", "Result"],
        [
          ["North", "North", "?"],
          ["North", "South", "Attract"],
        ],
      ),
      steps: [
        "The two poles are the same kind (like poles).",
        "The law of magnetism says like poles repel.",
        "So the magnets push each other apart.",
      ],
      answer: "They repel",
    },
    commonMistakes: [
      "Saying all metals are magnetic; copper and aluminium are not",
      "Using attraction to prove something is a magnet; only repulsion proves it",
      "Thinking a broken magnet has one N piece and one S piece; each piece has both poles",
    ],
    realLifeLink:
      "A jua kali worker uses a magnet to find iron nails in a pile of sawdust, because iron is magnetic and sawdust is not.",
    diagrams: [
      magnetsPhoto,
      table(
        ["Material", "Magnetic?"],
        [
          ["Iron nail", "Magnetic"],
          ["Steel pin", "Magnetic"],
          ["Nickel coin", "Magnetic"],
          ["Copper wire", "Non-magnetic"],
          ["Aluminium foil", "Non-magnetic"],
          ["Plastic comb", "Non-magnetic"],
        ],
        "Magnetic and non-magnetic materials",
      ),
      flow(
        "Plotting a magnetic field with a compass",
        [
          [
            "Place magnet on paper",
            "Put a bar magnet in the middle of a sheet of paper.",
          ],
          [
            "Put compass near N pole",
            "Place a plotting compass beside the north pole and mark dots at the ends of the needle.",
          ],
          [
            "Move compass to the new dot",
            "Move the compass so one end of the needle lies on the last dot, then mark the other end.",
          ],
          [
            "Repeat until the S pole",
            "Keep going until the line reaches the south pole.",
          ],
          [
            "Join the dots",
            "Draw a smooth line with an arrow from N to S. Start again from a new point for other lines.",
          ],
        ],
        { caption: "Each line drawn is a magnetic field line." },
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Law of magnetism",
      statement: "Like poles repel and unlike poles attract.",
    },
    {
      kind: "property",
      title: "Magnetic materials",
      statement: "Iron, steel, nickel and cobalt are magnetic.",
    },
    {
      kind: "convention",
      title: "Field direction",
      statement:
        "Field lines run from the north pole to the south pole outside a magnet.",
    },
  ],
  questions: [
    vq({
      key: "sci7-field-1",
      difficulty: "foundation",
      prompt: "Which of these materials is attracted by a magnet?",
      answer: mcq(
        ["Aluminium foil", "Copper wire", "Iron nail", "Plastic comb"],
        2,
      ),
      finalAnswer: "Iron nail",
      steps: [
        s(
          "Iron is a magnetic material",
          "Copper and aluminium are metals but not magnetic.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-field-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What happens when a north pole is brought near another north pole (the cell marked ?)?",
      diagram: table(
        ["Pole 1", "Pole 2", "Result"],
        [
          ["North", "South", "Attract"],
          ["North", "North", "?"],
          ["South", "South", "Repel"],
        ],
      ),
      answer: text("repel", "they repel", "repulsion"),
      finalAnswer: "Repel",
      steps: [s("Like poles repel", "This is the law of magnetism.", "B1")],
    }),
    vq({
      key: "sci7-field-3",
      difficulty: "standard",
      prompt:
        "Iron filings are sprinkled round a bar magnet, as in the picture. Where are the filings closest together?",
      diagram: magnetsPhoto,
      answer: mcq(
        [
          "At the middle of the magnet",
          "At the poles",
          "Far from the magnet",
          "Everywhere equally",
        ],
        1,
      ),
      finalAnswer: "At the poles",
      steps: [
        s(
          "The magnetic force is strongest at the poles",
          "Filings gather where the field is strongest.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-field-4",
      difficulty: "standard",
      prompt:
        "Study the flow chart for plotting a field. What is the missing first step (marked ?)?",
      diagram: flow("Plotting a magnetic field", [
        ["?", "Put a bar magnet in the middle of a sheet of paper."],
        [
          "Mark compass positions",
          "Place a plotting compass near the N pole and mark the ends of the needle.",
        ],
        [
          "Move and repeat",
          "Move the compass along the dots until you reach the S pole.",
        ],
        ["Join the dots", "Draw a smooth line with an arrow from N to S."],
      ]),
      answer: mcq(
        [
          "Heat the magnet",
          "Place the magnet on paper",
          "Hammer the magnet",
          "Remove the compass",
        ],
        1,
      ),
      finalAnswer: "Place the magnet on paper",
      steps: [
        s(
          "The magnet must be on the paper before anything is marked",
          "It is the starting point of the method.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-field-5",
      difficulty: "standard",
      prompt: "A bar magnet is broken into two pieces. What do you get?",
      answer: mcq(
        [
          "One N piece and one S piece",
          "Two pieces with no poles",
          "Two smaller magnets, each with N and S poles",
          "Two non-magnetic pieces",
        ],
        2,
      ),
      finalAnswer: "Two smaller magnets, each with N and S poles",
      steps: [
        s(
          "A single pole cannot exist alone",
          "Each piece forms its own two poles.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-field-6",
      difficulty: "advanced",
      prompt:
        "A learner brings the end of a rod near the north pole of a magnet and it is attracted. Another learner says this proves the rod is a magnet. Which test would prove it?",
      answer: mcq(
        [
          "See if it is attracted to the south pole",
          "See if it is repelled by one pole",
          "See if it is made of metal",
          "See if it is heavy",
        ],
        1,
      ),
      finalAnswer: "See if it is repelled by one pole",
      steps: [
        s(
          "Attraction happens with both a magnet and a plain piece of iron",
          "So attraction is not a sure test.",
          "M1",
        ),
        s(
          "Only repulsion happens between like poles of two magnets",
          "Repulsion proves the rod is a magnet.",
          "A1",
        ),
      ],
    }),
  ],
});

const makingAndUsingMagnets = makeConcept({
  slug: "making-storing-and-using-magnets",
  title: "Making, demagnetising, storing and using magnets",
  summary:
    "Make magnets by stroking and by electricity, demagnetise them, store them with keepers and list their uses.",
  lesson: {
    objectives: [
      "Make a magnet by stroking and by the electrical method",
      "Demagnetise a magnet by heating, hammering and alternating current",
      "Explain why magnets are stored with keepers and give uses of magnets",
    ],
    explanation: [
      "Magnets can be made by stroking. In the single-touch method, one pole of a magnet is stroked from one end of a steel bar to the other, always in the same direction, and lifted high away from the bar at the end of each stroke. After about 30 strokes the bar becomes a magnet. The end where the stroke finishes gets the opposite pole to the stroking pole.",
      "In the electrical method, a steel bar is placed inside a coil of insulated copper wire joined to a direct current (DC) supply. When the switch is closed, current flows in the coil and the steel bar becomes a magnet. If an iron core is used and the current is kept on, the result is an electromagnet. An electromagnet is switched off when the current stops, and its strength increases with more turns of wire or more current.",
      "A magnet can lose its magnetism if it is heated strongly, hammered, dropped, or placed inside a coil with alternating current (AC) that is slowly pulled away. These methods scramble the tiny magnetic parts inside the magnet. To keep magnets strong, store them in pairs with unlike poles side by side, and place soft iron pieces called keepers across the ends. Keepers keep the magnetic force inside the magnets.",
      "Magnets have many uses. A compass uses a magnet to find direction. Fridge doors have magnetic strips to keep them shut. Scrap metal yards use magnets to sort iron and steel from other metals. Speakers and bells use magnets. Large electromagnets in cranes lift heavy iron and steel at Mombasa port and scrap yards and drop them when the current is switched off.",
    ],
    keyFacts: [
      {
        title: "Making magnets",
        statement:
          "Stroking with a magnet or using a coil with direct current.",
      },
      {
        title: "Demagnetising",
        statement: "Heating, hammering or using alternating current in a coil.",
      },
      {
        title: "Keepers",
        statement:
          "Soft iron pieces across the ends of stored magnets keep them strong.",
      },
    ],
    workedExample: {
      problem:
        "Describe how to make a magnet from a steel bar using single-touch stroking.",
      diagram: flow("Making a magnet by single-touch stroking", [
        [
          "Place steel bar on table",
          "Lay the steel bar flat so it can be stroked along its length.",
        ],
        [
          "Stroke with one pole",
          "Draw one pole of a magnet from one end of the bar to the other.",
        ],
        [
          "Lift high and return",
          "At the end of each stroke, lift the magnet well above the bar and bring it back to the start.",
        ],
        [
          "Repeat about 30 times",
          "Always stroke in the same direction with the same pole.",
        ],
        ["Test the bar", "Check that it picks up pins. It is now a magnet."],
      ]),
      steps: [
        "Lay the bar flat and stroke it from end to end using one pole of a magnet.",
        "Lift the magnet high at the end of each stroke so you do not undo the work.",
        "Repeat about 30 times, always in the same direction.",
        "Test the bar by checking that it picks up small pins.",
      ],
      answer:
        "Stroke in one direction with one pole, lifting away at the end of each stroke, about 30 times",
    },
    commonMistakes: [
      "Stroking back and forth along the bar, which cancels the magnetism",
      "Storing magnets with like poles together and no keepers",
      "Thinking the electrical method works with an alternating current; direct current is needed",
    ],
    realLifeLink:
      "In Mombasa and in scrap-metal yards, large cranes use electromagnets to lift old steel and drop it when the current is switched off. At home, a fridge door stays shut because of a magnetic strip.",
    diagrams: [
      flow(
        "Making an electromagnet",
        [
          [
            "Wind insulated wire",
            "Wrap many turns of insulated copper wire round a soft iron nail.",
          ],
          [
            "Join to a cell",
            "Connect the ends of the wire to a cell or battery with a switch.",
          ],
          [
            "Close the switch",
            "Current flows through the coil and the iron becomes a strong magnet.",
          ],
          [
            "Pick up pins",
            "The electromagnet attracts iron and steel objects.",
          ],
          [
            "Open the switch",
            "The current stops, the magnetism disappears and the objects drop.",
          ],
        ],
        {
          caption:
            "More turns of wire or a larger current gives a stronger electromagnet.",
        },
      ),
      flow("Demagnetising a magnet by heating", [
        ["Take the magnet", "Choose the magnet you want to demagnetise."],
        ["Heat it strongly", "Hold it in a flame until it is red hot."],
        [
          "Tiny magnets scramble",
          "The heat shakes the tiny magnetic parts and they face in different directions.",
        ],
        ["Let it cool", "Test it: it no longer picks up pins."],
      ]),
      magnetsPhoto,
      sourcesPhoto,
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Making magnets",
      statement:
        "Stroke with one pole in one direction, or use a coil with direct current.",
    },
    {
      kind: "principle",
      title: "Demagnetising",
      statement:
        "Heating, hammering or alternating current scrambles the tiny magnets.",
    },
    {
      kind: "principle",
      title: "Electromagnet",
      statement:
        "A coil with an iron core is a magnet only while current flows.",
    },
  ],
  questions: [
    vq({
      key: "sci7-mag-1",
      difficulty: "foundation",
      prompt: "Which of these is a way of demagnetising a magnet?",
      answer: mcq(
        [
          "Stroking it with another magnet",
          "Heating it strongly",
          "Storing it with keepers",
          "Putting it in a coil with direct current",
        ],
        1,
      ),
      finalAnswer: "Heating it strongly",
      steps: [
        s(
          "Heating scrambles the tiny magnetic parts",
          "This removes the magnetism.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mag-2",
      difficulty: "foundation",
      prompt:
        "Which piece of equipment in a scrap-metal yard lifts heavy steel and drops it when switched off?",
      diagram: flow("Lifting scrap with a crane", [
        ["Switch on current", "Current flows through the coil of the crane."],
        [
          "?",
          "The coil with an iron core becomes a strong magnet that lifts the steel.",
        ],
        ["Move the load", "The crane carries the steel to the new place."],
        ["Switch off current", "The magnetism disappears and the steel drops."],
      ]),
      answer: text(
        "electromagnet",
        "an electromagnet",
        "the electromagnet",
        "electro magnet",
      ),
      finalAnswer: "Electromagnet",
      steps: [
        s(
          "A coil and iron core with current is an electromagnet",
          "It can be switched on and off.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mag-3",
      difficulty: "standard",
      prompt:
        "Why are bar magnets stored in pairs with soft iron keepers across the ends?",
      answer: mcq(
        [
          "To make them heavier",
          "To keep the magnetism from fading",
          "To make them rust",
          "To make the poles the same",
        ],
        1,
      ),
      finalAnswer: "To keep the magnetism from fading",
      steps: [
        s(
          "Keepers complete the path of the magnetic field inside the pair",
          "This stops the magnets from weakening.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mag-4",
      difficulty: "standard",
      prompt:
        "Study the flow chart for single-touch stroking. What is the missing step (marked ?)?",
      diagram: flow("Making a magnet by single-touch stroking", [
        ["Place steel bar on table", "Lay the steel bar flat."],
        [
          "Stroke with one pole",
          "Draw one pole of a magnet along the bar in one direction.",
        ],
        ["?"],
        ["Repeat about 30 times", "Always stroke in the same direction."],
      ]),
      answer: mcq(
        [
          "Heat the bar",
          "Lift the magnet high and return",
          "Hammer the bar",
          "Remove the bar",
        ],
        1,
      ),
      finalAnswer: "Lift the magnet high and return",
      steps: [
        s(
          "At the end of each stroke the magnet is lifted away",
          "Dragging it back along the bar would undo the magnetism.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mag-5",
      difficulty: "standard",
      prompt:
        "A student makes an electromagnet with a coil of wire round an iron nail and a battery. How can she make it stronger?",
      answer: mcq(
        [
          "Use fewer turns of wire",
          "Use more turns of wire",
          "Use a plastic rod instead of iron",
          "Remove the battery",
        ],
        1,
      ),
      finalAnswer: "Use more turns of wire",
      steps: [
        s(
          "More turns of wire make a stronger magnetic effect",
          "Also a larger current helps.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mag-6",
      difficulty: "advanced",
      prompt:
        "Study the flow chart of the electrical method of making a magnet. What is the missing step (marked ?) that must happen for the steel bar to become a magnet?",
      diagram: flow("Making a magnet by the electrical method", [
        [
          "Place steel bar in a coil",
          "Insert the steel bar inside a coil of insulated wire.",
        ],
        [
          "Connect to DC supply",
          "Join the coil to a cell or battery through a switch.",
        ],
        ["?", "Current flows round the coil."],
        ["Steel bar becomes a magnet", "The bar now attracts pins."],
      ]),
      answer: mcq(
        [
          "Open the switch",
          "Close the switch",
          "Heat the coil",
          "Hammer the bar",
        ],
        1,
      ),
      finalAnswer: "Close the switch",
      steps: [
        s(
          "Current can only flow when the circuit is complete",
          "Closing the switch completes the circuit.",
          "M1",
        ),
        s("The coil then magnetises the bar", "Conclusion.", "A1"),
      ],
    }),
  ],
});

export const forceAndEnergy7: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "electrical-energy",
      title: "Electrical Energy",
      description:
        "Sources of electricity, circuit components and symbols, series and parallel circuits, conductors and insulators, and electrical safety.",
      concepts: [sourcesAndCircuits, seriesParallelSafety],
    },
    {
      slug: "magnetism",
      title: "Magnetism",
      description:
        "Magnetic materials, poles and fields, making, demagnetising and storing magnets, and uses of magnets.",
      concepts: [magnetsAndFields, makingAndUsingMagnets],
    },
  ],
};
