import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Pre-Technical Studies (Upper Primary) — third expansion
 * strand. Covers communication tools (radio, telephone, letters,
 * internet), simple electric circuits, seeds and planting tools, and
 * caring for growing plants. Avoids topics already covered in
 * content.ts (hand tools), expand_a.ts (measuring, drawing, building
 * materials, structures) and expand_b.ts (energy sources, simple
 * machines, workshop safety). Question keys are prefixed "pts4c-"
 * to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const commTable = table(
  ["Communication tool", "What it does", "Example use"],
  [
    ["Letter", "Carries a written message by post", "Sending greetings to a relative"],
    ["Telephone", "Carries a spoken message instantly", "Calling a friend or parent"],
    ["Radio", "Sends sounds to many people at once", "Listening to news and music"],
    ["Television", "Sends pictures and sound to many people", "Watching the news"],
    ["Internet", "Sends messages, pictures and sounds worldwide", "Email, video calls, videos"],
  ],
  "Communication tools and what they do",
);

const circuitFlow = flow(
  "Parts of a simple electric circuit",
  [
    ["Battery", "The source that pushes electric current."],
    ["Wire", "Carries the current around the circuit."],
    ["Bulb", "Uses the current and gives out light."],
    ["Switch", "Opens or closes the circuit to control the current."],
  ],
  { caption: "Current flows only when the circuit is a complete closed loop." },
);

const plantingTable = table(
  ["Tool", "What it does"],
  [
    ["Hoe or jembe", "Breaks and turns the soil for planting"],
    ["Rake", "Levels the soil and gathers it into ridges"],
    ["Watering can or bucket", "Carries water to young plants"],
    ["Seeds", "The small parts that grow into new plants"],
    ["Spade", "Digs holes for seedlings"],
  ],
  "Tools used for planting seeds",
);

const growTable = table(
  ["Stage", "What happens"],
  [
    ["Seed", "A small part of a plant that can grow into a new plant"],
    ["Sprout", "The first tiny shoot and root push out of the seed"],
    ["Seedling", "A young plant with small leaves"],
    ["Adult plant", "A full-grown plant that can flower and make seeds"],
    ["Harvest", "The ripe vegetables or fruits are picked to eat"],
  ],
  "The life of a food plant",
);

/* ------------------------------------------------------------------ */
/* Strand: Technology, Circuits and Growing Plants                     */
/* ------------------------------------------------------------------ */

export const pts4ExpandC: StrandSeed = {
  slug: "technology-circuits-growing-plants",
  title: "Technology, Circuits and Growing Plants",
  subStrands: [
    {
      slug: "communication-and-circuits",
      title: "Communication and Electric Circuits",
      description:
        "Identify communication tools used in Kenya and understand how a simple electric circuit works with a battery, wires, bulb and switch.",
      concepts: [
        makeConcept({
          slug: "communication-tools",
          title: "Communication tools",
          summary:
            "Name tools used to send messages — letters, telephones, radios, televisions and the internet — and match each to what it sends.",
          lesson: {
            objectives: [
              "Define communication",
              "Name common communication tools",
              "Match each tool to the kind of message it carries",
            ],
            explanation: [
              "Communication is the passing of a message from one person or place to another. Messages can be written words, spoken words, pictures or sounds. We communicate every day when we talk, write notes and send messages.",
              "A letter carries a written message by post to someone far away. A telephone carries spoken words instantly across distances. A radio sends sounds to many people at the same time. A television sends pictures and sound to many viewers. The internet can send messages, pictures, sound and even video anywhere in the world.",
              "In Kenya, people use mobile phones and the internet in towns and many rural areas. Radios are still common because they are cheap and need little power. Postal services deliver letters and parcels. Choosing the right tool depends on distance, speed, cost and whether a picture or sound is needed.",
            ],
            keyFacts: [
              { title: "Communication", statement: "The passing of a message from one person or place to another." },
              { title: "Letter", statement: "A written message sent by post." },
              { title: "Telephone", statement: "Carries spoken messages quickly over distance." },
              { title: "Radio", statement: "Sends sounds to many listeners at once." },
              { title: "Internet", statement: "Sends messages, pictures, sound and video worldwide." },
            ],
            workedExample: {
              problem:
                "Amina wants to send her grandmother a birthday card quickly, and the grandmother lives in another town. Which communication tool should she use?",
              steps: [
                "A birthday card is a written message.",
                "The grandmother is far away but reachable by phone or post; a phone call is quick, but a card needs writing and delivery.",
              ],
              answer: "A letter or card sent by post, or a phone call if speed matters most",
            },
            commonMistakes: [
              "Thinking a radio sends messages to one person only",
              "Confusing a television (pictures and sound) with a letter (written words)",
              "Believing all communication needs electricity — letters and spoken word do not",
            ],
            realLifeLink:
              "In Kenya, Safaricom mobile money messages and M-Pesa SMS help people send money and greetings far away, while community radios share news in local languages.",
            diagrams: [commTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Communication",
              statement: "The passing of a message — words, sounds, pictures or signs — from one person or place to another.",
            },
            {
              kind: "principle",
              title: "Messages have a sender and receiver",
              statement: "Every communication needs someone to send the message and someone to receive it.",
            },
            {
              kind: "principle",
              title: "Choose the right tool",
              statement: "Use the tool that suits the message, the distance and the time available.",
            },
          ],
          questions: [
            q1(
              "pts4c-comm-01",
              "foundation",
              "What is communication?",
              mcq(
                [
                  "The passing of a message from one person or place to another",
                  "The building of a house",
                  "The growing of crops",
                  "The measuring of weight",
                ],
                0,
              ),
              "The passing of a message from one person or place to another",
              ["Communication sends words, sounds or pictures between people.", "Recall the definition."],
            ),
            q1(
              "pts4c-comm-02",
              "foundation",
              "Which tool carries a written message by post?",
              mcq(
                ["Telephone", "Radio", "Letter", "Television"],
                2,
              ),
              "Letter",
              ["Letters are written messages delivered by post.", "Match the tool to the message."],
            ),
            q1(
              "pts4c-comm-03",
              "foundation",
              "A telephone is mainly used to send",
              mcq(
                ["Written letters", "Spoken words quickly", "Pictures only", "Parcels"],
                1,
              ),
              "Spoken words quickly",
              ["Telephones carry voice messages instantly.", "Match tool to message type."],
            ),
            q1(
              "pts4c-comm-04",
              "foundation",
              "Which communication tool sends pictures and sound to many viewers at once?",
              mcq(
                ["Letter", "Television", "Telephone", "Postcard"],
                1,
              ),
              "Television",
              ["Television broadcasts pictures and sound to many people.", "Identify the broadcasting tool."],
            ),
            q1(
              "pts4c-comm-05",
              "foundation",
              "A radio sends what kind of message?",
              mcq(
                ["Pictures", "Sound only", "Written words only", "Parcels"],
                1,
              ),
              "Sound only",
              ["Radios broadcast sound to many listeners.", "Recall what a radio sends."],
            ),
            q1(
              "pts4c-comm-06",
              "foundation",
              "Which tool can send messages, pictures and videos anywhere in the world?",
              mcq(
                ["Letter", "Radio", "Internet", "Drum"],
                2,
              ),
              "Internet",
              ["The internet connects computers and phones worldwide.", "Identify the worldwide tool."],
            ),
            q1(
              "pts4c-comm-07",
              "foundation",
              "Who receives a message in communication?",
              mcq(
                ["The sender", "The receiver", "The tool", "The postman only"],
                1,
              ),
              "The receiver",
              ["Communication needs a sender and a receiver.", "Recall the two roles."],
            ),
            q1(
              "pts4c-comm-08",
              "standard",
              "Which is the slowest way to send a message to someone in another town?",
              mcq(
                ["Telephone call", "Email", "Letter by post", "Video call"],
                2,
              ),
              "Letter by post",
              ["Letters travel by road or air mail and take days.", "Compare the speeds."],
            ),
            q1(
              "pts4c-comm-09",
              "foundation",
              "In Kenya, many people in rural areas use mobile phones mainly to",
              mcq(
                ["Send money and messages", "Cook food", "Build houses", "Measure fields"],
                0,
              ),
              "Send money and messages",
              ["Mobile phones are used for calls, SMS and M-Pesa.", "Recall everyday phone use."],
            ),
            q1(
              "pts4c-comm-11",
              "standard",
              "Match each tool to its message: radio, letter, television.",
              text([
                "radio sends sound; letter sends written words; television sends pictures and sound",
                "radio - sound; letter - written message; television - pictures and sound",
              ]),
              "Radio - sound; letter - written message; television - pictures and sound",
              ["Match each tool to what it carries.", "Check each pairing."],
            ),
            q1(
              "pts4c-comm-12",
              "advanced",
              "Why are radios still common in many Kenyan homes even though phones exist?",
              mcq(
                [
                  "They are the only way to communicate",
                  "They are cheap, need little power and reach many people at once",
                  "They send pictures better than phones",
                  "They do not need batteries",
                ],
                1,
              ),
              "They are cheap, need little power and reach many people at once",
              ["Radios broadcast to many listeners and work on small batteries or solar.", "Reason about popularity."],
            ),
            q1(
              "pts4c-comm-13",
              "standard",
              "Otieno wants to send a photo of his school project to his cousin studying abroad. Which tool is most suitable?",
              mcq(
                ["A letter", "A radio", "The internet", "A drum"],
                2,
              ),
              "The internet",
              ["Photos and files travel quickly over the internet.", "Choose the tool for pictures."],
            ),
            q1(
              "pts4c-comm-14",
              "standard",
              "Which communication tool does NOT need electricity to work?",
              mcq(
                ["Television", "Telephone", "Letter carried by post", "Internet router"],
                2,
              ),
              "Letter carried by post",
              ["Letters move by transport, not electricity.", "Check each tool's power needs."],
            ),
            bq({
              key: "pts4c-comm-15",
              difficulty: "standard",
              prompt:
                "Study the table. Which communication tool sends sound to many people at once?",
              diagram: table(
                ["Tool", "What it sends"],
                [
                  ["Letter", "Written words"],
                  ["?", "Sound to many listeners"],
                  ["Television", "Pictures and sound"],
                ],
              ),
              answer: mcq(
                ["Telephone", "Radio", "Postcard", "Email"],
                1,
              ),
              finalAnswer: "Radio",
              steps: [
                ["Radio broadcasts sound to many listeners", "Match the description to the tool.", "B1"],
              ],
            }),
            q1(
              "pts4c-comm-16",
              "standard",
              "A village announces market day through the community radio. This is called broadcasting because",
              mcq(
                [
                  "It sends the message to one person only",
                  "It sends the message to many people at the same time",
                  "It travels by post",
                  "It uses no technology",
                ],
                1,
              ),
              "It sends the message to many people at the same time",
              ["Broadcasting means sending to a wide audience.", "Define broadcasting."],
            ),
            bq({
              key: "pts4c-comm-17",
              difficulty: "standard",
              prompt:
                "State two communication tools and one message each can carry.",
              answer: {
                type: "text",
                accepted: [
                  "telephone - spoken words; letter - written words; radio - sound; television - pictures and sound; internet - messages, pictures, video",
                ],
              },
              finalAnswer: "Any two tool–message pairs",
              steps: [
                ["Name the first tool and its message", "E.g. telephone carries spoken words.", "B1"],
                ["Name the second tool and its message", "E.g. radio carries sound.", "B1"],
              ],
              notes: ["Accept any two correct pairs."],
            }),
            q1(
              "pts4c-comm-18",
              "advanced",
              "Why might a farmer choose a radio over a telephone to share weather news with the whole village?",
              mcq(
                [
                  "A radio reaches many listeners at once while a phone reaches one person",
                  "A radio is faster than any phone",
                  "A radio sends pictures",
                  "Phones cannot carry sound",
                ],
                0,
              ),
              "A radio reaches many listeners at once while a phone reaches one person",
              ["Broadcast reaches an audience; a call reaches one receiver.", "Compare reach."],
            ),
            q1(
              "pts4c-comm-19",
              "advanced",
              "Baraka sent a message by letter, but it took two weeks to arrive. Which factor most affected the speed?",
              mcq(
                [
                  "The size of the envelope",
                  "The distance and the speed of transport",
                  "The colour of the stamp",
                  "The handwriting",
                ],
                1,
              ),
              "The distance and the speed of transport",
              ["Letters travel physically; far distances and slow transport delay delivery.", "Analyse the cause."],
            ),
            bq({
              key: "pts4c-comm-20",
              difficulty: "advanced",
              prompt:
                "Compare letters and telephone calls as ways to communicate. Give one advantage of each.",
              answer: {
                type: "text",
                accepted: [
                  "letter: keeps a permanent written record; telephone: instant and allows talking back and forth",
                  "letters can carry documents and pictures; calls are fast and two-way",
                ],
              },
              finalAnswer:
                "Letters give a permanent record; phone calls are instant and two-way",
              steps: [
                ["State one advantage of letters", "Permanent record, can carry documents.", "M1"],
                ["State one advantage of phone calls", "Instant, two-way conversation.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "simple-electric-circuits",
          title: "Simple electric circuits",
          summary:
            "Identify the parts of a simple circuit — battery, wires, bulb and switch — and explain why the bulb lights only in a complete circuit.",
          lesson: {
            objectives: [
              "Name the parts of a simple electric circuit",
              "Explain what makes a circuit complete",
              "Describe the role of a switch in a circuit",
            ],
            explanation: [
              "Electricity flows in a path called a circuit. A simple circuit has four parts: a battery (the source of electricity), wires (the path), a bulb (which uses electricity to give light), and often a switch (which opens or closes the path).",
              "For the bulb to light, the current must travel in a complete loop from the battery, through the wires and bulb, and back to the battery. If the circuit is broken — a wire is loose, a switch is open, or a wire is cut — the current cannot flow and the bulb stays dark.",
              "A switch is like a gate in the circuit. When the switch is closed (ON), the circuit is complete and current flows. When the switch is open (OFF), the circuit is broken and the bulb goes off. Batteries can run down and must be replaced, and wires and bulbs must be handled carefully because electricity can give a shock.",
            ],
            keyFacts: [
              { title: "Circuit", statement: "The closed path that electric current flows through." },
              { title: "Battery", statement: "The source that pushes the current." },
              { title: "Bulb", statement: "Uses current and gives out light." },
              { title: "Switch", statement: "Opens or closes the circuit to control the current." },
              { title: "Complete circuit", statement: "A closed loop where current can flow from battery back to battery." },
            ],
            workedExample: {
              problem:
                "A bulb is connected to a battery with wires, but the switch is open. Does the bulb light? Why?",
              steps: [
                "An open switch breaks the circuit.",
                "Current can only flow in a complete loop, so the bulb stays off.",
              ],
              answer: "No — the open switch makes the circuit incomplete",
            },
            commonMistakes: [
              "Thinking a bulb lights whenever it is near a battery, even with a broken circuit",
              "Believing current is 'used up' before returning to the battery",
              "Playing with batteries and bulbs without adult supervision",
            ],
            realLifeLink:
              "Every torchlight is a simple circuit: batteries, wires, a bulb and a switch. The same idea powers school torches and solar lamps.",
            diagrams: [circuitFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Electric circuit",
              statement: "A closed path of wires through which electric current flows.",
            },
            {
              kind: "principle",
              title: "Current needs a complete loop",
              statement: "The bulb lights only when the circuit is complete — broken at any point, the current stops.",
            },
            {
              kind: "principle",
              title: "Handle electricity safely",
              statement: "Use batteries and bulbs under supervision and never put them in the mouth or near water.",
            },
          ],
          questions: [
            q1(
              "pts4c-circ-01",
              "foundation",
              "Which part of a circuit provides the electricity?",
              mcq(
                ["The bulb", "The wire", "The battery", "The switch"],
                2,
              ),
              "The battery",
              ["The battery is the source of the current.", "Recall the parts of a circuit."],
            ),
            q1(
              "pts4c-circ-02",
              "foundation",
              "What does a bulb do in a circuit?",
              mcq(
                ["Stores electricity", "Carries current and gives light", "Measures time", "Opens the circuit"],
                1,
              ),
              "Carries current and gives light",
              ["The bulb converts current into light.", "Match part to function."],
            ),
            q1(
              "pts4c-circ-03",
              "foundation",
              "What is the job of the wires in a circuit?",
              mcq(
                ["To make the bulb brighter", "To carry the current around the circuit", "To store charge", "To measure voltage"],
                1,
              ),
              "To carry the current around the circuit",
              ["Wires are the path for current.", "Recall the function of wires."],
            ),
            q1(
              "pts4c-circ-04",
              "foundation",
              "What does a switch do in a circuit?",
              mcq(
                ["Makes the battery last longer", "Opens or closes the circuit", "Produces electricity", "Lights the bulb"],
                1,
              ),
              "Opens or closes the circuit",
              ["A switch controls whether current can flow.", "Recall the function of a switch."],
            ),
            q1(
              "pts4c-circ-05",
              "foundation",
              "A torchlight is an example of",
              mcq(
                ["A lever", "A simple electric circuit", "A pulley", "A measuring tool"],
                1,
              ),
              "A simple electric circuit",
              ["Torches use batteries, wires, a bulb and a switch.", "Recognise the real-life circuit."],
            ),
            q1(
              "pts4c-circ-06",
              "foundation",
              "When the switch is ON, the circuit is",
              mcq(
                ["Open", "Closed and complete", "Broken", "Empty"],
                1,
              ),
              "Closed and complete",
              ["ON means the path is closed so current flows.", "Recall switch positions."],
            ),
            q1(
              "pts4c-circ-07",
              "foundation",
              "For a bulb to light, the circuit must be",
              mcq(
                ["Open", "Incomplete", "Complete", "Very long"],
                2,
              ),
              "Complete",
              ["Current needs a closed loop to flow.", "Recall the condition for light."],
            ),
            q1(
              "pts4c-circ-09",
              "foundation",
              "A battery in a circuit supplies",
              mcq(
                ["Light directly", "Electric current", "Sound", "Heat only"],
                1,
              ),
              "Electric current",
              ["The battery pushes current through the wires.", "Recall the battery's role."],
            ),
            q1(
              "pts4c-circ-10",
              "standard",
              "If one wire in a circuit is cut, the bulb will",
              mcq(
                ["Light brighter", "Stay off because the circuit is broken", "Explode", "Glow red"],
                1,
              ),
              "Stay off because the circuit is broken",
              ["A broken wire makes an incomplete circuit.", "Predict the result."],
            ),
            q1(
              "pts4c-circ-11",
              "standard",
              "Why does a bulb go out when the switch is turned OFF?",
              mcq(
                [
                  "The battery is removed",
                  "The open switch breaks the circuit so current cannot flow",
                  "The bulb runs out of light",
                  "The wires melt",
                ],
                1,
              ),
              "The open switch breaks the circuit so current cannot flow",
              ["OFF opens the circuit, stopping the current.", "Explain the mechanism."],
            ),
            q1(
              "pts4c-circ-12",
              "advanced",
              "In a circuit with one battery, one bulb and two wires, the bulb does not light. Which fault is most likely?",
              mcq(
                ["The bulb is too bright", "One wire is loose or the switch is open", "The battery is too new", "The wires are too long"],
                1,
              ),
              "One wire is loose or the switch is open",
              ["An incomplete circuit is the usual cause.", "Diagnose the fault."],
            ),
            q1(
              "pts4c-circ-13",
              "standard",
              "What happens to the current when the circuit is complete?",
              mcq(
                ["It stops", "It flows from the battery through the wires and back", "It disappears", "It turns into water"],
                1,
              ),
              "It flows from the battery through the wires and back",
              ["Current flows in a loop only in a complete circuit.", "Describe current flow."],
            ),
            q1(
              "pts4c-circ-14",
              "standard",
              "Why should we be careful when handling batteries and bulbs?",
              mcq(
                [
                  "They are very heavy",
                  "Electricity can give a shock and batteries contain chemicals",
                  "They make loud noises",
                  "They are made of glass only",
                ],
                1,
              ),
              "Electricity can give a shock and batteries contain chemicals",
              ["Batteries can leak chemicals and current can shock.", "Recall safety rules."],
            ),
            bq({
              key: "pts4c-circ-15",
              difficulty: "standard",
              prompt:
                "Name the four parts of a simple electric circuit and state the job of each.",
              answer: {
                type: "text",
                accepted: [
                  "battery supplies current; wires carry current; bulb gives light; switch opens or closes the circuit",
                ],
              },
              finalAnswer:
                "Battery - source; wires - path; bulb - light; switch - control",
              steps: [
                ["Name the battery and its job", "Source of electric current.", "B1"],
                ["Name the wires, bulb and switch with jobs", "Path, light, control.", "B1"],
              ],
              notes: ["Accept all four parts with correct jobs."],
            }),
            q1(
              "pts4c-circ-16",
              "standard",
              "Ama connects a bulb to a battery but forgets one wire. What will she observe?",
              mcq(
                ["The bulb lights normally", "The bulb stays off", "The battery explodes", "The bulb becomes a torch"],
                1,
              ),
              "The bulb stays off",
              ["A missing wire makes the circuit incomplete.", "Predict the observation."],
            ),
            q1(
              "pts4c-circ-17",
              "advanced",
              "Which is the safest way to test a simple circuit in class?",
              mcq(
                [
                  "Use mains electricity from the wall socket",
                  "Use a dry battery and low-voltage bulb with a teacher present",
                  "Put the battery in water",
                  "Touch the wires with wet hands",
                ],
                1,
              ),
              "Use a dry battery and low-voltage bulb with a teacher present",
              ["Classroom circuits use safe batteries, not mains power.", "Choose the safe method."],
            ),
            q1(
              "pts4c-circ-18",
              "standard",
              "In a working torch, the switch is described as 'closed'. This means the",
              mcq(
                ["Circuit is open", "Circuit is complete and current flows", "Battery is empty", "Bulb is broken"],
                1,
              ),
              "Circuit is complete and current flows",
              ["Closed switch completes the loop.", "Interpret 'closed'."],
            ),
            q1(
              "pts4c-circ-19",
              "advanced",
              "Two identical bulbs are connected one after another in the same circuit. If one bulb is removed, what happens to the other?",
              mcq(
                ["It lights brighter", "It goes off because the circuit is now incomplete", "It stays the same", "It makes a sound"],
                1,
              ),
              "It goes off because the circuit is now incomplete",
              ["Removing a part breaks the single loop, stopping current to both.", "Reason about series circuits."],
            ),
            bq({
              key: "pts4c-circ-20",
              difficulty: "advanced",
              prompt:
                "Explain why a torch bulb lights only when the switch is pushed to ON.",
              answer: {
                type: "text",
                accepted: [
                  "ON closes the switch so the circuit is complete and current flows from the battery through the bulb and back",
                ],
              },
              finalAnswer:
                "ON completes the circuit so current flows and lights the bulb",
              steps: [
                ["Describe what ON does to the switch", "Closes the circuit path.", "M1"],
                ["Link completeness to current and light", "Current flows only in a complete loop, lighting the bulb.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "seeds-and-growing-plants",
      title: "Seeds and Growing Plants",
      description:
        "Identify seeds and planting tools such as hoes, rakes and watering cans, and describe the stages from seed to harvest.",
      concepts: [
        makeConcept({
          slug: "seeds-and-planting-tools",
          title: "Seeds and planting tools",
          summary:
            "Recognise seeds as the start of new plants and match planting tools — hoe, rake, spade, watering can — to their jobs.",
          lesson: {
            objectives: [
              "Define a seed and give examples",
              "Name tools used for planting",
              "Match each planting tool to its job",
            ],
            explanation: [
              "A seed is a small part of a plant that can grow into a new plant. Seeds come in many sizes and shapes: maize seeds are yellow grains, bean seeds are kidney-shaped, and some seeds like those of the sausage tree are tiny. Inside a seed is a tiny plant embryo and stored food.",
              "Before planting, the soil must be prepared. A hoe or jembe breaks hard soil and turns it over so it is loose and airy. A rake levels the soil and gathers it into ridges or rows. A spade digs holes for seedlings. Seeds are then placed at the right depth and covered with soil.",
              "Young plants need water to grow. A watering can or bucket carries water to the seedlings. In Kenya, farmers plant maize, beans, sukuma wiki, tomatoes and many other crops. Good planting gives the crop a strong start so it grows well.",
            ],
            keyFacts: [
              { title: "Seed", statement: "A small part of a plant that can grow into a new plant." },
              { title: "Hoe or jembe", statement: "Breaks and turns the soil before planting." },
              { title: "Rake", statement: "Levels soil and makes ridges or rows." },
              { title: "Watering can", statement: "Carries water to young plants." },
              { title: "Planting depth", statement: "Seeds are covered with soil, not left on top." },
            ],
            workedExample: {
              problem:
                "Kamau wants to plant maize seeds in his shamba. Which tool should he use first to prepare the hard soil?",
              steps: [
                "Hard soil must be broken and turned over first.",
                "A hoe or jembe does this job.",
              ],
              answer: "A hoe or jembe",
            },
            commonMistakes: [
              "Planting seeds on top of the soil instead of covering them",
              "Using a rake where the soil is still hard and unbroken",
              "Watering with dirty or too much water that drowns young seeds",
            ],
            realLifeLink:
              "In Kenyan shambas, the jembe is the most common tool for preparing fields, and every planting season families sow maize and bean seeds together.",
            diagrams: [plantingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Seed",
              statement: "A small part of a plant that can grow into a new plant when given water, warmth and soil.",
            },
            {
              kind: "principle",
              title: "Prepare the soil first",
              statement: "Break and level the soil before planting so seeds have loose, airy ground to grow in.",
            },
            {
              kind: "principle",
              title: "Cover and water seeds",
              statement: "Seeds need to be covered with soil and kept moist to sprout.",
            },
          ],
          questions: [
            q1(
              "pts4c-seed-01",
              "foundation",
              "What is a seed?",
              mcq(
                [
                  "A small part of a plant that can grow into a new plant",
                  "A type of tool",
                  "A kind of soil",
                  "A watering can",
                ],
                0,
              ),
              "A small part of a plant that can grow into a new plant",
              ["Seeds grow into new plants.", "Recall the definition of a seed."],
            ),
            q1(
              "pts4c-seed-02",
              "foundation",
              "Which tool breaks and turns hard soil before planting?",
              mcq(
                ["Watering can", "Hoe or jembe", "Rake", "Spade only"],
                1,
              ),
              "Hoe or jembe",
              ["The jembe breaks and turns the soil.", "Match tool to job."],
            ),
            q1(
              "pts4c-seed-03",
              "foundation",
              "A rake is used to",
              mcq(
                ["Water plants", "Level soil and gather it into ridges", "Dig deep holes", "Harvest crops"],
                1,
              ),
              "Level soil and gather it into ridges",
              ["Rakes smooth and shape the soil surface.", "Recall the rake's job."],
            ),
            q1(
              "pts4c-seed-04",
              "foundation",
              "What carries water to young plants?",
              mcq(
                ["Hoe", "Rake", "Watering can or bucket", "Spade"],
                2,
              ),
              "Watering can or bucket",
              ["Watering cans and buckets carry water.", "Match tool to job."],
            ),
            q1(
              "pts4c-seed-05",
              "foundation",
              "Which of these is a seed?",
              mcq(
                ["A maize grain", "A jembe", "A rake", "A spade"],
                0,
              ),
              "A maize grain",
              ["Maize grains are seeds that grow into maize plants.", "Identify the seed."],
            ),
            q1(
              "pts4c-seed-06",
              "foundation",
              "What do seeds need to grow into plants?",
              mcq(
                ["Only sunlight", "Water, warmth and soil", "Only stones", "Nothing at all"],
                1,
              ),
              "Water, warmth and soil",
              ["Seeds need water, warmth, air and soil to grow.", "Recall growing needs."],
            ),
            q1(
              "pts4c-seed-07",
              "standard",
              "Where are seeds usually placed when planting?",
              mcq(
                ["On top of the soil", "Inside the soil, covered with earth", "In the air", "Under a rock only"],
                1,
              ),
              "Inside the soil, covered with earth",
              ["Seeds are covered with soil at the right depth.", "Recall planting depth."],
            ),
            q1(
              "pts4c-seed-08",
              "foundation",
              "A spade is mainly used to",
              mcq(
                ["Level soil", "Dig holes for seedlings", "Water plants", "Cut grass"],
                1,
              ),
              "Dig holes for seedlings",
              ["Spades dig holes for planting seedlings.", "Match tool to job."],
            ),
            q1(
              "pts4c-seed-10",
              "foundation",
              "What should be done to soil before planting seeds in it?",
              mcq(
                ["Paint it", "Break it up and make it loose", "Cover it with plastic only", "Leave it hard and dry"],
                1,
              ),
              "Break it up and make it loose",
              ["Loose soil lets roots and water reach the seeds.", "Recall soil preparation."],
            ),
            q1(
              "pts4c-seed-11",
              "standard",
              "Put these planting steps in order: cover seeds with soil, break soil with a hoe, water the seeds.",
              text([
                "break soil with a hoe; cover seeds with soil; water the seeds",
                "hoe the soil first, then plant and cover seeds, then water",
              ]),
              "Break soil with a hoe; plant and cover seeds; water the seeds",
              ["Soil is prepared first, then seeds are planted and watered.", "Order the steps."],
            ),
            q1(
              "pts4c-seed-12",
              "standard",
              "Why must seeds be covered with soil after planting?",
              mcq(
                [
                  "To keep them dark and safe from birds",
                  "So they stay moist, protected and in contact with the soil",
                  "To make them heavier",
                  "It is not necessary",
                ],
                1,
              ),
              "So they stay moist, protected and in contact with the soil",
              ["Soil cover keeps seeds moist and protected.", "Explain the reason."],
            ),
            q1(
              "pts4c-seed-13",
              "standard",
              "Wanjiru has hard, dry ground in her garden. Which tool should she use first?",
              mcq(
                ["Watering can", "Hoe or jembe", "Rake", "Bucket"],
                1,
              ),
              "Hoe or jembe",
              ["Hard ground must be broken before planting.", "Choose the first tool."],
            ),
            q1(
              "pts4c-seed-14",
              "standard",
              "After planting, seeds are sprinkled with water mainly to",
              mcq(
                ["Make them float", "Help them sprout by keeping them moist", "Feed the birds", "Cool the sun"],
                1,
              ),
              "Help them sprout by keeping them moist",
              ["Water keeps seeds moist so they can germinate.", "Explain watering."],
            ),
            bq({
              key: "pts4c-seed-15",
              difficulty: "standard",
              prompt:
                "Study the table. Which tool is used to dig holes for seedlings?",
              diagram: table(
                ["Tool", "Job"],
                [
                  ["Hoe", "Breaks soil"],
                  ["?", "Digs holes for seedlings"],
                  ["Rake", "Levels soil"],
                ],
              ),
              answer: mcq(
                ["Watering can", "Spade", "Jembe", "Bucket"],
                1,
              ),
              finalAnswer: "Spade",
              steps: [
                ["Match the job to the tool", "The spade digs holes.", "B1"],
              ],
            }),
            q1(
              "pts4c-seed-16",
              "standard",
              "Why is loose, airy soil better for seeds than hard, compacted soil?",
              mcq(
                [
                  "It looks nicer",
                  "Roots and water can move through it easily",
                  "Seeds cannot grow in hard soil at all",
                  "It needs no watering",
                ],
                1,
              ),
              "Roots and water can move through it easily",
              ["Loose soil lets water and roots penetrate.", "Reason about soil quality."],
            ),
            bq({
              key: "pts4c-seed-17",
              difficulty: "standard",
              prompt:
                "Name three tools used for planting and state what each does.",
              answer: {
                type: "text",
                accepted: [
                  "hoe breaks soil; rake levels soil; watering can waters plants; spade digs holes",
                ],
              },
              finalAnswer: "Any three correct tool–job pairs",
              steps: [
                ["Name the first tool and job", "E.g. hoe breaks soil.", "B1"],
                ["Name the second tool and job", "E.g. rake levels soil.", "B1"],
                ["Name the third tool and job", "E.g. watering can waters plants.", "B1"],
              ],
              notes: ["Accept any three correct pairs."],
            }),
            q1(
              "pts4c-seed-18",
              "advanced",
              "A farmer plants bean seeds but they never sprout. Which is the most likely cause?",
              mcq(
                [
                  "The seeds were planted too deep and stayed dry",
                  "The soil was too loose",
                  "There was too much water",
                  "The rake was used",
                ],
                0,
              ),
              "The seeds were planted too deep and stayed dry",
              ["Seeds need moisture and the right depth to sprout.", "Diagnose the problem."],
            ),
            q1(
              "pts4c-seed-19",
              "advanced",
              "Why do farmers plant seeds in rows or ridges instead of scattering them randomly?",
              mcq(
                [
                  "It is faster to do",
                  "Rows give each plant space, water and sunlight and make weeding and harvesting easier",
                  "Seeds grow only in straight lines",
                  "It uses fewer seeds",
                ],
                1,
              ),
              "Rows give each plant space, water and sunlight and make weeding and harvesting easier",
              ["Rows organise the crop for growth and care.", "Reason about planting layout."],
            ),
            bq({
              key: "pts4c-seed-20",
              difficulty: "advanced",
              prompt:
                "Describe the correct steps for planting maize seeds in a garden, from soil preparation to watering.",
              answer: {
                type: "text",
                accepted: [
                  "break soil with a hoe; level with a rake; make rows; plant seeds at the right depth and cover; water gently",
                ],
              },
              finalAnswer:
                "Hoe the soil, level it, plant and cover seeds, then water",
              steps: [
                ["Prepare the soil", "Break with a hoe and level with a rake.", "M1"],
                ["Plant and water", "Place seeds at the right depth, cover, and water.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "growing-plants-to-harvest",
          title: "Growing plants to harvest",
          summary:
            "Describe the stages a plant passes through — seed, sprout, seedling, adult plant and harvest — and the care plants need to grow.",
          lesson: {
            objectives: [
              "Name the stages of plant growth",
              "Describe what plants need to grow",
              "Explain what harvest means",
            ],
            explanation: [
              "After planting, a seed first swells with water, then a tiny root pushes down and a shoot pushes up. This first growth is called a sprout or seedling. The seedling grows leaves and a stem, and with enough water, sunlight, air and nutrients it becomes an adult plant.",
              "An adult plant may flower and later make new seeds, continuing the cycle. Many plants we eat — maize cobs, beans, sukuma wiki leaves, tomatoes — are harvested when they are ripe and ready to eat.",
              "Plants need regular care while growing: water when the soil is dry, weed to remove unwanted plants that compete for water and nutrients, and protect young plants from pests like insects and birds. Harvesting at the right time gives the best food.",
            ],
            keyFacts: [
              { title: "Sprout", statement: "The first tiny shoot and root that emerge from a seed." },
              { title: "Seedling", statement: "A young plant with small leaves." },
              { title: "Adult plant", statement: "A full-grown plant that can flower and make seeds." },
              { title: "Harvest", statement: "Picking ripe crops to eat." },
              { title: "Weeding", statement: "Removing unwanted plants that compete with crops." },
            ],
            workedExample: {
              problem:
                "A bean seed is planted. Put the stages in order from planting to eating.",
              steps: [
                "Seed → sprout → seedling → adult plant → harvest.",
                "The plant grows through each stage before the beans are picked.",
              ],
              answer: "Seed, sprout, seedling, adult plant, harvest",
            },
            commonMistakes: [
              "Thinking plants only need water and nothing else",
              "Confusing a sprout (first growth) with a seedling (young plant with leaves)",
              "Harvesting fruits and vegetables before they are ripe",
            ],
            realLifeLink:
              "In Kenyan homes and schools, sukuma wiki is harvested leaf by leaf over many weeks, while maize and beans are harvested once when ripe.",
            diagrams: [growTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Germination",
              statement: "The process by which a seed starts to grow into a sprout.",
            },
            {
              kind: "principle",
              title: "Plants need care",
              statement: "Plants need water, sunlight, air, nutrients and protection from pests to grow well.",
            },
            {
              kind: "principle",
              title: "Harvest at the right time",
              statement: "Crops are picked when ripe for the best taste and nutrition.",
            },
          ],
          questions: [
            q1(
              "pts4c-grow-01",
              "foundation",
              "What is a sprout?",
              mcq(
                [
                  "A type of seed",
                  "The first tiny shoot and root that emerge from a seed",
                  "A harvesting tool",
                  "A kind of soil",
                ],
                1,
              ),
              "The first tiny shoot and root that emerge from a seed",
              ["A sprout is the first growth from a seed.", "Recall the term."],
            ),
            q1(
              "pts4c-grow-02",
              "foundation",
              "Which comes first in the life of a plant?",
              mcq(
                ["Harvest", "Seed", "Fruit", "Flower"],
                1,
              ),
              "Seed",
              ["Every plant starts life as a seed.", "Order the life cycle."],
            ),
            q1(
              "pts4c-grow-03",
              "foundation",
              "What does a seedling look like?",
              mcq(
                ["A full-grown tree", "A young plant with small leaves", "A dried seed", "A ripe fruit"],
                1,
              ),
              "A young plant with small leaves",
              ["A seedling is a young plant.", "Identify the stage."],
            ),
            q1(
              "pts4c-grow-04",
              "foundation",
              "Harvest means",
              mcq(
                ["Planting seeds", "Picking ripe crops to eat", "Watering plants", "Pulling weeds only"],
                1,
              ),
              "Picking ripe crops to eat",
              ["Harvest is gathering mature crops.", "Define harvest."],
            ),
            q1(
              "pts4c-grow-05",
              "foundation",
              "Which of these does a plant need to grow well?",
              mcq(
                ["Only water", "Water, sunlight, air and nutrients", "Only stones", "Only darkness"],
                1,
              ),
              "Water, sunlight, air and nutrients",
              ["Plants need several things to grow.", "Recall plant needs."],
            ),
            q1(
              "pts4c-grow-06",
              "foundation",
              "A full-grown plant that can flower and make seeds is called",
              mcq(
                ["A sprout", "An adult plant", "A seedling", "A harvest"],
                1,
              ),
              "An adult plant",
              ["The adult stage is when the plant is mature.", "Name the stage."],
            ),
            q1(
              "pts4c-grow-07",
              "standard",
              "Weeding a garden helps crops because it",
              mcq(
                ["Removes unwanted plants competing for water and nutrients", "Makes the soil harder", "Kills all the seeds", "Waters the plants"],
                0,
              ),
              "Removes unwanted plants competing for water and nutrients",
              ["Weeds take water and nutrients from crops.", "Explain weeding."],
            ),
            q1(
              "pts4c-grow-10",
              "foundation",
              "Why do young plants need protection from birds and insects?",
              mcq(
                ["They are afraid of the dark", "Birds and insects may eat the leaves and damage the plant", "It makes them grow faster", "It is not needed"],
                1,
              ),
              "Birds and insects may eat the leaves and damage the plant",
              ["Pests can destroy young plants.", "Recall why protection is needed."],
            ),
            q1(
              "pts4c-grow-11",
              "standard",
              "Put the stages in order: harvest, seed, seedling, sprout, adult plant.",
              text([
                "seed, sprout, seedling, adult plant, harvest",
                "seed then sprout then seedling then adult plant then harvest",
              ]),
              "Seed → sprout → seedling → adult plant → harvest",
              ["A plant grows from seed to harvest.", "Order the life cycle."],
            ),
            q1(
              "pts4c-grow-12",
              "standard",
              "Why is it important to harvest crops at the right time?",
              mcq(
                [
                  "To save water",
                  "Ripe crops taste best and give the most nutrition",
                  "It makes the plants grow taller",
                  "It is only for fun",
                ],
                1,
              ),
              "Ripe crops taste best and give the most nutrition",
              ["Ripeness gives the best food.", "Explain harvest timing."],
            ),
            q1(
              "pts4c-grow-13",
              "standard",
              "A tomato plant has flowers. What stage is it in?",
              mcq(
                ["Seed", "Sprout", "Adult plant", "Harvest"],
                2,
              ),
              "Adult plant",
              ["Flowering happens in the adult stage.", "Identify the stage."],
            ),
            q1(
              "pts4c-grow-14",
              "standard",
              "Which care task helps crops grow but is NOT watering?",
              mcq(
                ["Watering can", "Weeding", "Rain", "Irrigation"],
                1,
              ),
              "Weeding",
              ["Weeding removes competing plants.", "Identify the care task."],
            ),
            bq({
              key: "pts4c-grow-15",
              difficulty: "standard",
              prompt:
                "Study the table. Which stage comes right after a sprout?",
              diagram: table(
                ["Stage", "Description"],
                [
                  ["Seed", "Small plant part"],
                  ["Sprout", "First shoot and root"],
                  ["?", "Young plant with small leaves"],
                ],
              ),
              answer: mcq(
                ["Harvest", "Seedling", "Flower", "Fruit"],
                1,
              ),
              finalAnswer: "Seedling",
              steps: [
                ["Match description to stage", "Young plant with leaves is the seedling.", "B1"],
              ],
            }),
            q1(
              "pts4c-grow-16",
              "standard",
              "Why do seeds need warmth and water to sprout?",
              mcq(
                [
                  "Warmth and water wake the seed and start growth",
                  "They make the seed heavier",
                  "They are only for adults",
                  "Seeds do not need them",
                ],
                0,
              ),
              "Warmth and water wake the seed and start growth",
              ["Water and warmth trigger germination.", "Explain germination needs."],
            ),
            bq({
              key: "pts4c-grow-17",
              difficulty: "standard",
              prompt:
                "Name three things a farmer should do to care for growing crops.",
              answer: {
                type: "text",
                accepted: [
                  "water the plants; weed the garden; protect from pests; add nutrients or manure",
                ],
              },
              finalAnswer: "Any three: watering, weeding, pest protection, feeding",
              steps: [
                ["Name the first care task", "E.g. water the crops.", "B1"],
                ["Name the second care task", "E.g. weed the garden.", "B1"],
                ["Name the third care task", "E.g. protect from pests.", "B1"],
              ],
              notes: ["Accept any three correct care tasks."],
            }),
            q1(
              "pts4c-grow-18",
              "standard",
              "An adult maize plant produces a cob. This is part of",
              mcq(
                ["The seed", "The harvest", "The sprout", "The soil"],
                1,
              ),
              "The harvest",
              ["Cobs are the harvested part of maize.", "Identify the harvest."],
            ),
            q1(
              "pts4c-grow-19",
              "advanced",
              "A farmer notices his sukuma wiki plants are small and yellow. Which problem is most likely?",
              mcq(
                [
                  "The plants have too much water",
                  "The soil lacks nutrients or the plants need feeding",
                  "The plants are harvested too early",
                  "The seeds were planted too deep",
                ],
                1,
              ),
              "The soil lacks nutrients or the plants need feeding",
              ["Yellow, stunted plants often lack nutrients.", "Diagnose the problem."],
            ),
            bq({
              key: "pts4c-grow-20",
              difficulty: "advanced",
              prompt:
                "Explain how a farmer knows when a crop is ready for harvest.",
              answer: {
                type: "text",
                accepted: [
                  "the crop looks ripe — full size, right colour, firm fruit or dry ready maize cobs",
                ],
              },
              finalAnswer:
                "The crop shows signs of ripeness: size, colour, firmness or dry cobs",
              steps: [
                ["Describe ripeness signs", "Right size, colour, firmness or dry cobs.", "M1"],
                ["Link ripeness to best harvest", "Ripe crops taste best and store well.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
