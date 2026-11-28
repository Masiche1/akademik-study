import { bq, flow, makeConcept, mcq, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 5 Pre-Technical Studies (Upper Primary) — expansion strand B.
 * New strand: Electricity and Technology — simple circuits, conductors and
 * insulators, making simple circuits, communication technology, and safe use
 * of digital tools. Question keys are prefixed "pts5b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const circuitPartTable = table(
  ["Part", "What it does", "Example"],
  [
    ["Battery", "Supplies electrical energy", "Dry cell or rechargeable battery"],
    ["Connecting wires", "Carry electricity between parts", "Copper wire covered in plastic"],
    ["Light bulb", "Turns electrical energy into light", "The lamp in a torch"],
    ["Switch", "Opens or closes the circuit", "The button on a torch"],
    ["Holder", "Holds the battery and bulb in place", "Battery box and bulb holder"],
  ],
  "Parts of a simple electric circuit",
);

const conductorTable = table(
  ["Material", "Conducts electricity?", "Example use"],
  [
    ["Copper wire", "Yes — a conductor", "Inside electric cables"],
    ["Iron nail", "Yes — a conductor", "Test object in a circuit"],
    ["Rubber", "No — an insulator", "Covering on cables"],
    ["Plastic", "No — an insulator", "Switch and plug covers"],
    ["Glass", "No — an insulator", "Lamp covers"],
    ["Wood (dry)", "No — an insulator", "Handles of tools"],
  ],
  "Conductors and insulators",
);

const circuitFlow = flow(
  "Steps for making a simple circuit",
  [
    ["Gather materials", "Battery, wires, bulb, bulb holder, switch"],
    ["Connect the battery", "Join wires to the battery terminals"],
    ["Join the bulb", "Connect the bulb holder in the loop"],
    ["Add the switch", "Put the switch in one wire"],
    ["Test the circuit", "Close the switch and check the bulb lights"],
  ],
  { caption: "A complete loop must be joined for the bulb to light." },
);

const commTable = table(
  ["Technology", "What it does", "Example in Kenya"],
  [
    ["Telephone", "Carries voices over wires or air", "Mobile phones"],
    ["Radio", "Sends sound to many listeners", "KBC radio and vernacular stations"],
    ["Television", "Sends pictures and sound", "News and learning programmes"],
    ["Internet", "Shares information worldwide", "Email, search and learning sites"],
    ["Computer", "Stores and processes information", "School computer labs"],
  ],
  "Communication technologies",
);

const digitalSafetyTable = table(
  ["Rule", "Why it matters"],
  [
    ["Do not share passwords or personal details", "Strangers can misuse your information"],
    ["Do not believe everything online", "Some websites give wrong information"],
    ["Limit screen time", "Too much screen time harms eyes and health"],
    ["Be kind online", "Words online can hurt like words spoken"],
    ["Tell an adult about bad content", "Adults can help keep you safe"],
  ],
  "Rules for using technology safely",
);

/* ------------------------------------------------------------------ */
/* Strand: Electricity and Technology                                   */
/* ------------------------------------------------------------------ */

export const electricityAndTechnology5: StrandSeed = {
  slug: "electricity-and-technology",
  title: "Electricity and Technology",
  subStrands: [
    {
      slug: "electricity-and-simple-circuits",
      title: "Electricity and Simple Circuits",
      description:
        "Identify the parts of a simple electric circuit, tell conductors from insulators, and make and test simple circuits safely.",
      concepts: [
        /* ---------------- Concept 1: parts of a circuit ----------- */
        makeConcept({
          slug: "parts-of-a-circuit",
          title: "Parts of a simple circuit",
          summary:
            "Name the parts of an electric circuit — battery, wires, bulb and switch — and describe what each one does.",
          lesson: {
            objectives: [
              "Define an electric circuit as a complete path for electricity",
              "Name the main parts of a simple circuit",
              "Explain the job of the battery, wires, bulb and switch",
            ],
            explanation: [
              "An electric circuit is a complete path that electricity travels along. Electricity comes out of a battery, flows through connecting wires, passes through a bulb or other device, and returns to the battery. If the path is broken anywhere, electricity stops and the device does not work.",
              "A battery is the source of energy. A dry cell, like the one in a torch, stores chemical energy and turns it into electrical energy. The battery has two ends: the positive (+) end and the negative (-) end.",
              "Connecting wires carry the electricity from part to part. A light bulb uses the electricity to produce light — electrical energy changes into light energy and some heat. A switch controls the circuit: when the switch is closed the circuit is complete and the bulb lights; when it is open the circuit is broken and the bulb goes off.",
              "Everything we plug in at home — torches, radios, televisions and fridges — works because it is connected to a complete circuit supplied by a power source such as the national grid.",
            ],
            keyFacts: [
              {
                title: "Circuit",
                statement:
                  "A complete path along which electricity flows.",
              },
              {
                title: "Battery",
                statement:
                  "The source of electrical energy in a simple circuit.",
              },
              {
                title: "Closed circuit",
                statement: "A complete circuit — the bulb lights.",
              },
              {
                title: "Open circuit",
                statement: "A broken circuit — the bulb stays off.",
              },
            ],
            workedExample: {
              problem:
                "Ama builds a circuit with a battery, two wires and a bulb. The bulb does not light. Her switch is open. Why?",
              steps: [
                "An open switch breaks the path of electricity.",
                "With a broken path the circuit is incomplete.",
                "Closing the switch completes the circuit.",
              ],
              answer: "The switch is open, so the circuit is incomplete; closing it will light the bulb",
            },
            commonMistakes: [
              "Thinking a battery alone lights a bulb without wires",
              "Believing electricity only flows when it is 'switched on inside the battery'",
              "Assuming any wire connection works — a loose or broken connection stops the current",
            ],
            realLifeLink:
              "A torch is a simple circuit: two batteries supply energy, wires carry it, the bulb gives light and the switch turns it on and off.",
            diagrams: [circuitPartTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Electric circuit",
              statement:
                "A complete path through which electric current flows.",
            },
            {
              kind: "definition",
              title: "Closed circuit",
              statement:
                "A circuit with an unbroken path; current flows and devices work.",
            },
            {
              kind: "definition",
              title: "Open circuit",
              statement:
                "A circuit with a gap in the path; no current flows.",
            },
          ],
          questions: [
            q1(
              "pts5b-cir-01",
              "foundation",
              "What is an electric circuit?",
              mcq(
                [
                  "A complete path that electricity flows along",
                  "A machine that makes electricity",
                  "A type of battery",
                  "A wire covered in plastic",
                ],
                0,
              ),
              "A complete path that electricity flows along",
              [
                "A circuit is a complete path for electricity.",
                "Recall the definition of a circuit.",
              ],
            ),
            q1(
              "pts5b-cir-02",
              "foundation",
              "Which part of a simple circuit supplies the energy?",
              mcq(["The wire", "The bulb", "The battery", "The switch"], 2),
              "The battery",
              [
                "The battery is the source of electrical energy.",
                "Identify the energy source.",
              ],
            ),
            q1(
              "pts5b-cir-03",
              "foundation",
              "What is the job of the connecting wires in a circuit?",
              mcq(
                [
                  "To make the bulb brighter",
                  "To carry electricity between the parts",
                  "To store energy",
                  "To open and close the circuit",
                ],
                1,
              ),
              "To carry electricity between the parts",
              [
                "Wires form the path that electricity travels along.",
                "Match the part to its job.",
              ],
            ),
            q1(
              "pts5b-cir-04",
              "foundation",
              "What does a light bulb do in a circuit?",
              mcq(
                [
                  "Stores electrical energy",
                  "Changes electrical energy into light",
                  "Cuts the circuit",
                  "Produces sound only",
                ],
                1,
              ),
              "Changes electrical energy into light",
              [
                "The bulb converts electrical energy to light energy.",
                "Recall what the bulb does.",
              ],
            ),
            q1(
              "pts5b-cir-05",
              "foundation",
              "What is the function of a switch in a circuit?",
              mcq(
                [
                  "To supply energy",
                  "To carry electricity",
                  "To open or close the circuit",
                  "To make the bulb bigger",
                ],
                2,
              ),
              "To open or close the circuit",
              [
                "A switch controls whether current can flow.",
                "Identify the switch's job.",
              ],
            ),
            q1(
              "pts5b-cir-06",
              "foundation",
              "A bulb in a circuit lights up only when the circuit is —",
              mcq(["open", "complete", "missing a battery", "made of wood"], 1),
              "complete",
              [
                "Current flows only in a complete circuit.",
                "Recall when a bulb lights.",
              ],
            ),
            q1(
              "pts5b-cir-07",
              "foundation",
              "A dry cell in a torch is an example of a —",
              mcq(["wire", "bulb", "switch", "battery"], 3),
              "battery",
              [
                "A dry cell is a small battery.",
                "Match the device part to its name.",
              ],
            ),
            q1(
              "pts5b-cir-08",
              "foundation",
              "Electricity flows through the — of a circuit.",
              mcq(["switch only", "wires", "bulb glass", "battery label"], 1),
              "wires",
              [
                "The connecting wires carry the current.",
                "Recall where current flows.",
              ],
            ),
            q1(
              "pts5b-cir-09",
              "foundation",
              "What happens to the bulb when the switch is open?",
              mcq(
                [
                  "It lights very brightly",
                  "It makes more energy",
                  "It stays off because the circuit is broken",
                  "It becomes a battery",
                ],
                2,
              ),
              "It stays off because the circuit is broken",
              [
                "An open switch breaks the path, so no current flows.",
                "Connect open switch to broken circuit.",
              ],
            ),
            q1(
              "pts5b-cir-10",
              "standard",
              "State three parts needed to make a simple electric circuit.",
              text(
                "battery, wires and bulb (or switch)",
                "a battery, connecting wires and a light bulb",
                "battery, wire, bulb",
              ),
              "A battery, connecting wires and a light bulb (a switch is also needed to control it)",
              [
                "Name three correct parts.",
                "Recall the circuit parts.",
              ],
            ),
            q1(
              "pts5b-cir-11",
              "standard",
              "Why is the battery called the source of a simple circuit?",
              text(
                "because it supplies the electrical energy that makes the bulb light",
                "it provides the energy for the circuit",
              ),
              "It supplies the electrical energy that makes the bulb light",
              [
                "The battery provides the energy; wires and bulb only carry and use it.",
                "Explain why it is the source.",
              ],
            ),
            q1(
              "pts5b-cir-12",
              "standard",
              "A bulb is correctly wired but does not light. The switch is open. Explain why.",
              text(
                "an open switch breaks the circuit so no current reaches the bulb",
                "the circuit is incomplete; electricity cannot flow",
              ),
              "The open switch breaks the circuit, so no current reaches the bulb",
              [
                "Link open switch to incomplete circuit.",
                "Explain the missing current.",
              ],
            ),
            q1(
              "pts5b-cir-13",
              "standard",
              "Compare the roles of the battery and the bulb in a circuit.",
              text(
                "the battery supplies electrical energy while the bulb uses it to produce light",
                "battery gives energy, bulb changes it to light",
              ),
              "The battery supplies energy; the bulb uses it to make light",
              [
                "State the job of each part.",
                "Compare the two parts.",
              ],
            ),
            q1(
              "pts5b-cir-14",
              "standard",
              "What is a complete circuit?",
              text(
                "a circuit where all parts are connected in an unbroken loop so current can flow",
                "a closed loop with no gaps",
              ),
              "A circuit with an unbroken path for current to flow",
              [
                "Complete means no gaps in the path.",
                "Define a complete circuit.",
              ],
            ),
            q1(
              "pts5b-cir-15",
              "standard",
              "Why do we use a switch instead of removing a wire each time we want the device off?",
              text(
                "a switch opens and closes the circuit easily and safely without disturbing the connections",
                "it is easier and safer to use a switch than to remove wires",
              ),
              "A switch opens and closes the circuit easily and safely",
              [
                "Give the convenience and safety reason.",
                "Explain the advantage of a switch.",
              ],
            ),
            q1(
              "pts5b-cir-16",
              "standard",
              "In a torch, what is the role of the two ends of the battery?",
              text(
                "the positive and negative ends connect to opposite sides so current can flow through the whole circuit",
                "one end is positive and the other negative; they complete the path",
              ),
              "The positive and negative ends connect to opposite sides of the circuit",
              [
                "Current flows from one terminal, through the circuit, back to the other.",
                "Explain the two terminals.",
              ],
            ),
            q1(
              "pts5b-cir-17",
              "standard",
              "Give two examples of devices at home that work using a complete circuit.",
              text(
                "torch, radio, television, fridge, fan, phone charger",
                "any two: radio, TV, fridge, fan, torch",
              ),
              "Any two, e.g. a torch and a radio",
              [
                "Name devices connected to power.",
                "Give two correct examples.",
              ],
            ),
            q1(
              "pts5b-cir-18",
              "standard",
              "Study the table. Which part stores energy instead of carrying or using it?",
              mcq(
                ["Connecting wires", "Light bulb", "Battery", "Switch"],
                2,
              ),
              "Battery",
              [
                "The battery stores chemical energy and supplies current.",
                "Read the table carefully.",
              ],
              circuitPartTable,
            ),
            bq({
              key: "pts5b-cir-19",
              difficulty: "standard",
              prompt:
                "Describe in order how electricity moves in a simple circuit that contains a battery, wires, a bulb and a switch.",
              answer: text(
                "electricity leaves the battery, flows through the wires, passes through the bulb which lights, returns to the battery, controlled by the switch",
                "battery sends current through wires to the bulb and back, when the switch is closed",
              ),
              finalAnswer:
                "Battery → wires → bulb → back to battery, only when the switch is closed",
              steps: [
                [
                  "State where current starts",
                  "It leaves the battery terminals.",
                  "M1",
                ],
                [
                  "Describe the path and the bulb",
                  "Wires carry it through the bulb which lights.",
                  "M1",
                ],
                [
                  "Mention the switch and return",
                  "Switch must be closed; current returns to battery.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for correct order and the role of the switch.",
              ],
            }),
            q1(
              "pts5b-cir-20",
              "advanced",
              "Explain why electricity cannot make a bulb light when one wire is disconnected, even though the battery is new.",
              text(
                "a disconnected wire breaks the complete path, so current cannot flow through the bulb",
                "the circuit is open; current needs an unbroken loop",
              ),
              "The disconnected wire breaks the complete path, so no current flows",
              [
                "Identify the break in the path.",
                "Explain why current stops.",
              ],
            ),
            q1(
              "pts5b-cir-21",
              "advanced",
              "A bulb is removed from a working circuit. Predict what happens and explain your answer.",
              text(
                "the bulb stops lighting and the circuit becomes incomplete because the path is broken",
                "no light because the gap makes the circuit open",
              ),
              "The bulb goes off because removing it breaks the complete circuit",
              [
                "Predict the effect first.",
                "Give the circuit reason.",
              ],
            ),
            q1(
              "pts5b-cir-22",
              "advanced",
              "Kiprono claims: 'If I hold the battery and bulb together with my hands, the bulb will light without any wires.' Is he right? Explain.",
              text(
                "he is partly right that a complete path is needed, but without wires the path is broken unless his body completes it; normally wires are needed and bare connections are dangerous",
                "wires are needed to complete the path safely; bare connections are dangerous",
              ),
              "No — a complete path needs conductors, and bare connections are dangerous",
              [
                "Evaluate the claim rather than agree fully.",
                "Mention the safety issue.",
              ],
            ),
            q1(
              "pts5b-cir-23",
              "advanced",
              "Why are switches in homes and torches placed where people can reach them easily?",
              text(
                "so users can open or close the circuit quickly and safely without touching wires or the bulb",
                "for easy, safe control of the circuit",
              ),
              "So users can control the circuit easily and safely",
              [
                "Give the safety and convenience reason.",
                "Link placement to safe use.",
              ],
            ),
            q1(
              "pts5b-cir-24",
              "advanced",
              "Design a simple circuit to power a model torch. List the parts in the order electricity passes through them.",
              text(
                "battery (source), switch, connecting wires, bulb (torch lamp), back to battery — a closed loop",
                "battery, wires, bulb, switch in a complete loop",
              ),
              "Battery → wires → bulb → back to battery, with a switch in the loop",
              [
                "List the parts and their order.",
                "Show it forms a closed loop.",
              ],
            ),
          ],
        }),

        /* -------- Concept 2: conductors and insulators ----------- */
        makeConcept({
          slug: "conductors-and-insulators",
          title: "Conductors and insulators",
          summary:
            "Distinguish materials that conduct electricity from those that insulate, and explain why cables and handles are made the way they are.",
          lesson: {
            objectives: [
              "Define conductors as materials that let electricity pass",
              "Define insulators as materials that block electricity",
              "Give examples of each and their everyday uses",
            ],
            explanation: [
              "Some materials let electricity flow through them easily — these are conductors. Metals such as copper, iron, aluminium and steel are good conductors. That is why the wires inside electric cables are made of copper or aluminium.",
              "Other materials do not let electricity pass — these are insulators. Rubber, plastic, glass, dry wood, air and cloth are insulators. This is why electric cables are covered with plastic or rubber: the covering protects us from electric shock while the metal inside carries the current.",
              "We test conductors with a simple circuit: touch two ends of a material across the battery and bulb. If the bulb lights, the material is a conductor; if it stays off, the material is an insulator.",
              "Knowing conductors and insulators keeps us safe. We never touch bare wires, and we keep appliances dry because water conducts electricity. Handles of tools, plugs and sockets are made of plastic or rubber for protection.",
            ],
            keyFacts: [
              {
                title: "Conductor",
                statement:
                  "A material that allows electricity to pass through, e.g. metals.",
              },
              {
                title: "Insulator",
                statement:
                  "A material that blocks electricity, e.g. rubber and plastic.",
              },
              {
                title: "Why cables are covered",
                statement:
                  "The plastic or rubber covering insulates us from the live wire inside.",
              },
              {
                title: "Safety",
                statement:
                  "Water conducts electricity — keep appliances and hands dry.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru tests a metal spoon and a plastic ruler in a circuit. The bulb lights with the spoon but not with the ruler. What does this show?",
              steps: [
                "A lit bulb means current flowed through the material.",
                "The metal spoon let current pass — it is a conductor.",
                "The ruler blocked current — it is an insulator.",
              ],
              answer: "The spoon is a conductor and the ruler is an insulator",
            },
            commonMistakes: [
              "Thinking all metals insulate — most metals conduct well",
              "Believing wet wood is always safe — water inside makes wood conduct",
              "Thinking plastic conducts because it is used in cables — the metal inside conducts, the plastic protects",
            ],
            realLifeLink:
              "Every electric cable in your home has a copper wire inside covered by plastic. The copper conducts the electricity and the plastic keeps you safe.",
            diagrams: [conductorTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Conductor",
              statement:
                "A material through which electric current can flow.",
            },
            {
              kind: "definition",
              title: "Insulator",
              statement:
                "A material that does not allow electric current to pass.",
            },
          ],
          questions: [
            q1(
              "pts5b-con-01",
              "foundation",
              "What is a conductor?",
              mcq(
                [
                  "A material that blocks electricity",
                  "A material that lets electricity pass through",
                  "A type of battery",
                  "A machine that makes light",
                ],
                1,
              ),
              "A material that lets electricity pass through",
              [
                "Conductors allow current to flow.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5b-con-02",
              "foundation",
              "What is an insulator?",
              mcq(
                [
                  "A material that conducts electricity",
                  "A material that lets heat only",
                  "A material that blocks electricity",
                  "A kind of wire",
                ],
                2,
              ),
              "A material that blocks electricity",
              [
                "Insulators stop current from flowing.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5b-con-03",
              "foundation",
              "Which of these is a conductor?",
              mcq(["Rubber", "Plastic", "Copper wire", "Glass"], 2),
              "Copper wire",
              [
                "Copper is a metal and conducts electricity.",
                "Pick the metal.",
              ],
            ),
            q1(
              "pts5b-con-04",
              "foundation",
              "Which of these is an insulator?",
              mcq(["Iron nail", "Aluminium foil", "Steel spoon", "Rubber"], 3),
              "Rubber",
              [
                "Rubber does not conduct electricity.",
                "Pick the non-metal.",
              ],
            ),
            q1(
              "pts5b-con-05",
              "foundation",
              "Why is the inside of an electric cable made of copper or aluminium?",
              mcq(
                [
                  "Because metals are strong insulators",
                  "Because metals conduct electricity well",
                  "Because metals are cheap paint",
                  "Because metals are light and float",
                ],
                1,
              ),
              "Because metals conduct electricity well",
              [
                "The metal core carries the current.",
                "Link cable core to conductors.",
              ],
            ),
            q1(
              "pts5b-con-06",
              "foundation",
              "Why is the outside of an electric cable covered with plastic?",
              mcq(
                [
                  "To make it look nice",
                  "To insulate us from the live wire",
                  "To help electricity flow faster",
                  "To store energy",
                ],
                1,
              ),
              "To insulate us from the live wire",
              [
                "Plastic is an insulator that protects us.",
                "Recall the safety purpose.",
              ],
            ),
            q1(
              "pts5b-con-07",
              "foundation",
              "A bulb lights in a test circuit when you touch a metal key across it. What is the key?",
              mcq(["An insulator", "A conductor", "A battery", "A switch"], 1),
              "A conductor",
              [
                "Metal let the current pass, so it conducted.",
                "Connect lit bulb to conductor.",
              ],
            ),
            q1(
              "pts5b-con-08",
              "foundation",
              "Which material would you use to make a safe handle for a screwdriver?",
              mcq(["Copper", "Iron", "Plastic", "Steel"], 2),
              "Plastic",
              [
                "Plastic insulates the hand from any live parts.",
                "Pick the insulator.",
              ],
            ),
            q1(
              "pts5b-con-09",
              "foundation",
              "Water is a — of electricity.",
              mcq(["conductor", "insulator", "source", "switch"], 0),
              "conductor",
              [
                "Water lets electricity pass, which is why wet hands are dangerous.",
                "Recall water's property.",
              ],
            ),
            q1(
              "pts5b-con-10",
              "standard",
              "State two materials that are conductors and two that are insulators.",
              text(
                "conductors: copper, iron, aluminium, steel; insulators: rubber, plastic, glass, dry wood",
                "metals conduct; rubber and plastic insulate",
              ),
              "Conductors e.g. copper and iron; insulators e.g. rubber and plastic",
              [
                "Give two correct examples of each.",
                "Separate metals from non-metals.",
              ],
            ),
            q1(
              "pts5b-con-11",
              "standard",
              "Explain how you can test whether a material is a conductor using a simple circuit.",
              text(
                "place the material between the battery and bulb in a circuit; if the bulb lights it is a conductor, if not it is an insulator",
                "touch the material in the circuit and see if the bulb lights",
              ),
              "Put the material in the circuit; a lit bulb means it conducts",
              [
                "Describe the test and how to read the result.",
                "Explain the testing method.",
              ],
            ),
            q1(
              "pts5b-con-12",
              "standard",
              "Why are plug tops and socket covers made of plastic or rubber?",
              text(
                "plastic and rubber are insulators, so they protect us from electric shock",
                "they insulate the live parts from our hands",
              ),
              "They are insulators that protect us from electric shock",
              [
                "Link material property to safety.",
                "Explain the safety reason.",
              ],
            ),
            q1(
              "pts5b-con-13",
              "standard",
              "Study the table. Which material would be the safest choice for the covering of a live wire?",
              mcq(["Copper", "Iron", "Rubber", "Aluminium"], 2),
              "Rubber",
              [
                "Rubber is an insulator, so it blocks the current.",
                "Read the table and pick the insulator.",
              ],
              conductorTable,
            ),
            q1(
              "pts5b-con-14",
              "standard",
              "A dry wooden ruler does not light the bulb in a test, but the same ruler soaked in water does. Explain.",
              text(
                "dry wood is an insulator, but water inside the wet wood conducts electricity",
                "water makes the wood conduct",
              ),
              "Dry wood insulates, but water in the wet wood lets current pass",
              [
                "Compare dry and wet wood.",
                "Explain the role of water.",
              ],
            ),
            q1(
              "pts5b-con-15",
              "standard",
              "Why must you never touch a bare (uncovered) electric wire?",
              text(
                "the bare metal conducts electricity straight into the body, which can cause electric shock",
                "metal conducts and can give a dangerous shock",
              ),
              "The bare metal conducts electricity into the body and can shock you",
              [
                "Link conductor + bare wire to shock risk.",
                "Explain the danger.",
              ],
            ),
            q1(
              "pts5b-con-16",
              "standard",
              "Compare a copper wire and a plastic-covered copper wire: which part conducts and which protects?",
              text(
                "the copper inside conducts electricity while the plastic covering insulates and protects us",
                "copper conducts, plastic insulates",
              ),
              "Copper conducts; the plastic covering insulates and protects",
              [
                "Name the conducting and insulating parts.",
                "Compare the two layers.",
              ],
            ),
            q1(
              "pts5b-con-17",
              "standard",
              "Give one everyday object where an insulator is used for safety near electricity.",
              text(
                "cable covering, plug top, switch cover, screwdriver handle, rubber gloves",
                "any one: cable plastic, plug cover, tool handle",
              ),
              "Any one, e.g. the plastic covering on a cable",
              [
                "Name an object and its insulating part.",
                "Give one correct example.",
              ],
            ),
            q1(
              "pts5b-con-18",
              "standard",
              "Why is air considered an insulator, and what does that mean for electricity overhead?",
              text(
                "air does not conduct electricity well, so overhead wires can carry current safely as long as nothing conductive touches them",
                "air insulates, so wires stay safe unless a conductor touches them",
              ),
              "Air insulates, so overhead wires are safe unless a conductor touches them",
              [
                "State air's property and the safety meaning.",
                "Explain the real-life link.",
              ],
            ),
            bq({
              key: "pts5b-con-19",
              difficulty: "standard",
              prompt:
                "Classify each material as a conductor or an insulator: copper, rubber, iron, plastic, aluminium, glass.",
              answer: text(
                "conductors: copper, iron, aluminium; insulators: rubber, plastic, glass",
                "copper, iron, aluminium conduct; rubber, plastic, glass insulate",
              ),
              finalAnswer:
                "Conductors: copper, iron, aluminium. Insulators: rubber, plastic, glass",
              steps: [
                [
                  "Identify the metals",
                  "Copper, iron and aluminium are metals.",
                  "M1",
                ],
                [
                  "Classify all six",
                  "Metals conduct; rubber, plastic and glass insulate.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for the three conductors and 1 mark for the three insulators.",
              ],
            }),
            q1(
              "pts5b-con-20",
              "advanced",
              "Explain why a circuit stops working when a plastic strip is placed between two touching metal parts, even though the parts still touch.",
              text(
                "the plastic is an insulator that breaks the conducting path, so current cannot flow",
                "plastic blocks the current even though parts touch",
              ),
              "The plastic insulator breaks the conducting path",
              [
                "Identify the insulating barrier.",
                "Explain why touching is not enough.",
              ],
            ),
            q1(
              "pts5b-con-21",
              "advanced",
              "Otieno argues that all wires should be made of plastic because plastic is safer. Evaluate his argument.",
              text(
                "plastic is safe but cannot conduct electricity, so wires need a metal core to carry current plus a plastic or rubber covering for safety",
                "wires need metal to conduct and plastic to insulate — both are needed",
              ),
              "He is partly right — wires need both a metal conductor and an insulating cover",
              [
                "Evaluate rather than agree fully.",
                "Explain the two-layer design.",
              ],
            ),
            q1(
              "pts5b-con-22",
              "advanced",
              "Why do electricians wear rubber-soled boots and use insulated tools when working on live circuits?",
              text(
                "rubber insulates the body from the ground and the tools, preventing electric current from passing through the body",
                "rubber and insulation block current from reaching the body",
              ),
              "Rubber and insulation block current from passing through the body",
              [
                "Explain how insulation protects the body.",
                "Link conductors in the body to danger.",
              ],
            ),
            q1(
              "pts5b-con-23",
              "advanced",
              "A student tests paper, a coin and a graphite pencil lead in a circuit and finds only the pencil lead lights the bulb. Explain this result.",
              text(
                "graphite in pencil lead conducts electricity; paper and the metal coin test shows coin should conduct — if it does not, the test connections were loose; graphite is a conductor while paper insulates",
                "graphite conducts; paper insulates; check coin connection",
              ),
              "Graphite conducts and paper insulates; the coin should conduct if connections are good",
              [
                "Classify graphite and paper correctly.",
                "Note the coin is also a conductor.",
              ],
            ),
            q1(
              "pts5b-con-24",
              "advanced",
              "Suggest why overhead power lines are kept well away from trees and buildings, using what you know about conductors and insulators.",
              text(
                "trees and buildings may become wet or damaged and conduct electricity to the ground or people; keeping distance prevents accidental contact with a live conductor",
                "keeping distance prevents a conductor touching the live wire",
              ),
              "Distance prevents accidental contact between the live wire and conductors",
              [
                "Reason from conductor/insulator ideas.",
                "Give a safety explanation.",
              ],
            ),
          ],
        }),

        /* -------- Concept 3: making simple circuits ------------ */
        makeConcept({
          slug: "making-simple-circuits",
          title: "Making and testing simple circuits",
          summary:
            "Follow steps to build a simple circuit with a battery, wires, bulb and switch, and troubleshoot when it does not work.",
          lesson: {
            objectives: [
              "List the materials needed to build a simple circuit",
              "Describe the steps of joining parts into a complete loop",
              "Troubleshoot a circuit that fails to light",
            ],
            explanation: [
              "To make a simple circuit you need a battery (or two dry cells), connecting wires, a bulb in a holder, and a switch. Gather everything before you start so nothing is missing.",
              "Join the parts in a loop: connect one wire from the battery to the bulb holder, another wire from the bulb holder to the switch, and a third wire from the switch back to the battery. Every part must be connected — the path must be complete with no gaps.",
              "Close the switch and test. If the bulb lights, the circuit works. If it does not, check for faults: is the switch open? Are the wires pushed fully onto the terminals? Is the bulb broken or flat? Is the battery dead? Fix each possible fault one at a time and test again.",
              "Always work safely: use low-voltage batteries only, never touch bare wires, keep the circuit away from water, and do not short-circuit the battery by joining its two ends directly with a wire — that makes it hot and can be dangerous.",
            ],
            keyFacts: [
              {
                title: "Materials",
                statement:
                  "Battery, wires, bulb holder, switch and connecting wires.",
              },
              {
                title: "Complete loop",
                statement:
                  "Every part must be connected so current can flow all the way round.",
              },
              {
                title: "Troubleshooting",
                statement:
                  "Check switch, connections, bulb and battery one at a time.",
              },
              {
                title: "Safety",
                statement:
                  "Use dry cells only; never short-circuit a battery.",
              },
            ],
            workedExample: {
              problem:
                "Baraka builds a circuit but the bulb stays off. List three things he should check first.",
              steps: [
                "Check the switch is closed.",
                "Check every wire is firmly connected.",
                "Check the bulb is not broken and the battery is not flat.",
              ],
              answer: "Switch, connections, bulb and battery",
            },
            commonMistakes: [
              "Leaving one part unconnected, so the circuit is never complete",
              "Testing only once and giving up instead of checking each part",
              "Joining the battery terminals directly with a wire (short circuit)",
            ],
            realLifeLink:
              "Repairing a torch at home follows the same steps: check the batteries, clean the contacts, check the bulb and test the switch.",
            diagrams: [circuitFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Build order",
              statement:
                "Connect battery → wires → bulb → switch in one complete loop.",
            },
            {
              kind: "definition",
              title: "Fault",
              statement:
                "Any break, loose connection or dead part that stops current flowing.",
            },
          ],
          questions: [
            q1(
              "pts5b-mk-01",
              "foundation",
              "Name two materials needed to make a simple circuit besides wires.",
              mcq(
                [
                  "A battery and a bulb",
                  "A hammer and a nail",
                  "Paper and glue",
                  "A ruler and a pencil",
                ],
                0,
              ),
              "A battery and a bulb",
              [
                "Battery supplies energy, bulb uses it.",
                "Recall the materials.",
              ],
            ),
            q1(
              "pts5b-mk-02",
              "foundation",
              "What must be true of the wires when you finish joining the circuit?",
              mcq(
                [
                  "They must be loose",
                  "They must form a complete loop with no gaps",
                  "They must be covered in paper",
                  "They must touch water",
                ],
                1,
              ),
              "They must form a complete loop with no gaps",
              [
                "A complete loop lets current flow.",
                "Recall the complete-path rule.",
              ],
            ),
            q1(
              "pts5b-mk-03",
              "foundation",
              "You close the switch of a correctly built circuit. What should happen?",
              mcq(
                [
                  "The battery empties instantly",
                  "The bulb lights",
                  "The wires melt",
                  "Nothing happens ever",
                ],
                1,
              ),
              "The bulb lights",
              [
                "Closed switch completes the circuit.",
                "Predict the result.",
              ],
            ),
            q1(
              "pts5b-mk-04",
              "foundation",
              "Which tool helps hold a bulb in a circuit?",
              mcq(["A bulb holder", "A saw", "A bucket", "A broom"], 0),
              "A bulb holder",
              [
                "The holder keeps the bulb connected.",
                "Recall the holder's role.",
              ],
            ),
            q1(
              "pts5b-mk-05",
              "foundation",
              "What should you do if your circuit's bulb does not light after the first try?",
              mcq(
                [
                  "Give up and throw it away",
                  "Check each part for faults and test again",
                  "Add more batteries endlessly",
                  "Wet the wires",
                ],
                1,
              ),
              "Check each part for faults and test again",
              [
                "Troubleshoot systematically.",
                "Choose the sensible action.",
              ],
            ),
            q1(
              "pts5b-mk-06",
              "foundation",
              "Which is the safest power source for a school experiment circuit?",
              mcq(
                ["Mains electricity from a socket",
                  "A torch battery (dry cell)",
                  "A car battery",
                  "A generator"],
                1,
              ),
              "A torch battery (dry cell)",
              [
                "Low-voltage dry cells are safe for experiments.",
                "Pick the safe source.",
              ],
            ),
            q1(
              "pts5b-mk-07",
              "foundation",
              "A short circuit happens when —",
              mcq(
                [
                  "the switch is open",
                  "the two battery terminals are joined directly by a wire",
                  "the bulb is removed",
                  "the wires are plastic",
                ],
                1,
              ),
              "the two battery terminals are joined directly by a wire",
              [
                "Joining terminals directly sends too much current.",
                "Recall what a short circuit is.",
              ],
            ),
            q1(
              "pts5b-mk-08",
              "foundation",
              "Where should the switch be placed in a simple circuit?",
              mcq(
                [
                  "Inside the battery",
                  "In one of the wires so it can open or close the path",
                  "Inside the bulb glass",
                  "Outside the loop, unattached",
                ],
                1,
              ),
              "In one of the wires so it can open or close the path",
              [
                "The switch must be in the conducting path.",
                "Recall switch placement.",
              ],
            ),
            q1(
              "pts5b-mk-09",
              "foundation",
              "Why must your hands be dry when working on a circuit?",
              mcq(
                [
                  "Dry hands conduct better",
                  "Water conducts electricity and wet hands risk shock",
                  "Wet hands make the bulb brighter",
                  "Dry hands save battery power",
                ],
                1,
              ),
              "Water conducts electricity and wet hands risk shock",
              [
                "Water is a conductor — keep hands dry.",
                "Recall the safety rule.",
              ],
            ),
            q1(
              "pts5b-mk-10",
              "standard",
              "List the steps, in order, for joining a simple circuit.",
              text(
                "connect wires to the battery, join the bulb holder in the loop, add the switch, close the switch and test",
                "battery → wires → bulb → switch, then test",
              ),
              "Connect battery, wires, bulb and switch into a loop, then test",
              [
                "Give the correct order.",
                "Recall the build sequence.",
              ],
            ),
            q1(
              "pts5b-mk-11",
              "standard",
              "Your circuit does not light. Give two possible faults to check.",
              text(
                "switch left open, loose wire connection, broken bulb or flat battery",
                "any two: open switch, loose wires, dead battery, broken bulb",
              ),
              "Any two: open switch, loose connection, flat battery, broken bulb",
              [
                "Give two correct possible faults.",
                "Recall troubleshooting checks.",
              ],
            ),
            q1(
              "pts5b-mk-12",
              "standard",
              "Explain why a circuit must be a complete loop for the bulb to light.",
              text(
                "current must flow from the battery through the bulb and back; a gap stops the flow",
                "electricity needs an unbroken path all the way round",
              ),
              "Current needs an unbroken path from battery, through the bulb, and back",
              [
                "Explain the current path.",
                "Link loop to lighting.",
              ],
            ),
            q1(
              "pts5b-mk-13",
              "standard",
              "Study the diagram. Which step adds control over when the bulb lights?",
              mcq(
                ["Gathering materials", "Joining the bulb", "Adding the switch", "Testing the circuit"],
                2,
              ),
              "Adding the switch",
              [
                "The switch opens or closes the circuit.",
                "Read the flow and identify control.",
              ],
              circuitFlow,
            ),
            q1(
              "pts5b-mk-14",
              "standard",
              "A student connects a bulb with only one wire. Why will it never light?",
              text(
                "one wire cannot complete the loop, so current has no return path to the battery",
                "the circuit is incomplete — current needs a full loop",
              ),
              "One wire cannot complete the loop, so current cannot flow",
              [
                "Identify the missing path.",
                "Explain why it fails.",
              ],
            ),
            q1(
              "pts5b-mk-15",
              "standard",
              "You want the bulb to stay off until you press a button. Which part do you adjust?",
              mcq(["The battery", "The switch", "The bulb holder", "The wire covering"], 1),
              "The switch",
              [
                "The switch controls the circuit.",
                "Match the need to the part.",
              ],
            ),
            q1(
              "pts5b-mk-16",
              "standard",
              "Why should you never join the two ends of a battery directly with a wire?",
              text(
                "it causes a short circuit — too much current makes the battery hot and can be dangerous",
                "a short circuit overheats the battery and is dangerous",
              ),
              "It causes a dangerous short circuit that overheats the battery",
              [
                "Name the danger: short circuit.",
                "Explain why it is unsafe.",
              ],
            ),
            q1(
              "pts5b-mk-17",
              "standard",
              "Describe how you would test whether a bulb is broken using a working circuit.",
              text(
                "replace the suspect bulb with a known working one; if it lights, the first bulb was broken",
                "swap bulbs and see if the circuit lights",
              ),
              "Swap in a known good bulb; a lit circuit means the old bulb was broken",
              [
                "Describe the swap test.",
                "Explain how to read the result.",
              ],
            ),
            q1(
              "pts5b-mk-18",
              "standard",
              "What does a 'fault' in a circuit mean?",
              text(
                "any problem such as a loose connection, broken bulb, flat battery or open switch that stops current flowing",
                "a break or defect that stops the circuit working",
              ),
              "Any break or defect that stops current flowing",
              [
                "Define fault in this context.",
                "Recall the meaning.",
              ],
            ),
            bq({
              key: "pts5b-mk-19",
              difficulty: "standard",
              prompt:
                "Amina's circuit does not light. The switch is closed and the wires look joined. Give two more things she should check and explain why.",
              answer: text(
                "check the bulb is not broken and the battery is not flat; also check connections are firm because any gap stops current",
                "test the bulb and battery; check connections are tight",
              ),
              finalAnswer:
                "Check the bulb, the battery and that every connection is firm",
              steps: [
                [
                  "Check the bulb",
                  "A broken bulb stops current.",
                  "M1",
                ],
                [
                  "Check the battery and connections",
                  "A flat battery or loose wire also breaks the circuit.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two correct checks with reasons.",
              ],
            }),
            q1(
              "pts5b-mk-20",
              "advanced",
              "Design a simple circuit that lets you turn a model lamp on and off without touching the wires. Describe the parts and their arrangement.",
              text(
                "battery, two wires, bulb holder with lamp and a switch joined in one loop; closing the switch lights the lamp, opening it turns it off",
                "battery-wires-bulb-switch in a closed loop",
              ),
              "Battery, wires, bulb and switch joined in a loop",
              [
                "List all parts and show the loop.",
                "Explain how the switch controls it.",
              ],
            ),
            q1(
              "pts5b-mk-21",
              "advanced",
              "Explain why a circuit with a battery, bulb and wires can light the bulb, but the same parts laid out in a straight line without joining them cannot.",
              text(
                "only a joined loop gives current a complete path from one battery end, through the bulb, back to the other end",
                "current needs a complete connected path, not just the parts",
              ),
              "Only joined parts form a complete path for current",
              [
                "Contrast laid-out parts vs connected loop.",
                "Explain the current path requirement.",
              ],
            ),
            q1(
              "pts5b-mk-22",
              "advanced",
              "Two students build identical circuits. One bulb is bright, the other's is dim. Suggest two reasons for the difference.",
              text(
                "different batteries (one flatter or weaker) or loose/dirty connections adding resistance in one circuit",
                "weaker battery or poorer connections in the dim circuit",
              ),
              "A weaker battery or looser connections can make the bulb dimmer",
              [
                "Give two plausible causes.",
                "Reason about what affects brightness.",
              ],
            ),
            q1(
              "pts5b-mk-23",
              "advanced",
              "You are given a box of mixed parts: batteries, wires, bulbs, switches, plastic strips and paper. Plan a safe test to sort conductors from insulators.",
              text(
                "use a working test circuit and touch each material across the battery and bulb; lit bulb means conductor, unlit means insulator; avoid mains power and keep hands dry",
                "test each material in a battery circuit; bulb lights = conductor",
              ),
              "Test each material in a simple battery circuit; a lit bulb shows a conductor",
              [
                "Describe a safe testing plan.",
                "Include how to read results.",
              ],
            ),
            q1(
              "pts5b-mk-24",
              "advanced",
              "A generator at a school fails and the hall lights go off. Using circuit ideas, explain what 'complete circuit' means for the school's power and why a single break can cut off many lights.",
              text(
                "school power is one large circuit; a break anywhere in the path stops current reaching the hall, so many lights go off together",
                "a single break in the main circuit cuts power to everything downstream",
              ),
              "One break in the main circuit stops current to everything connected",
              [
                "Apply circuit ideas to a real system.",
                "Explain why many devices fail together.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "technology-in-daily-life",
      title: "Technology in Daily Life",
      description:
        "Identify communication and digital technologies used in Kenya and explain how to use them safely and wisely.",
      concepts: [
        /* -------- Concept 4: communication technology ----------- */
        makeConcept({
          slug: "communication-technology",
          title: "Communication technology",
          summary:
            "Describe how telephone, radio, television, internet and computers help people communicate and learn.",
          lesson: {
            objectives: [
              "Name communication technologies used in Kenya",
              "Explain what each technology does",
              "Describe benefits and limits of these technologies",
            ],
            explanation: [
              "Communication technology helps people send messages and information quickly over long distances. Long ago people used drums, horns and messengers; today we have the telephone, radio, television, computers and the internet.",
              "The telephone lets us talk to someone far away — today mostly through mobile phones. Radio sends sound programmes to many listeners at once, even where there is no electricity. Television sends pictures and sound, so we can watch news and learning programmes. The internet connects computers worldwide so we can share information, learn and do business.",
              "In Kenya, mobile phones are everywhere. M-Pesa lets people send and receive money safely by phone, and farmers check market prices. Many homes use solar-powered radios and televisions. Schools use computers and the internet for research and online learning.",
              "These technologies have limits: they need batteries, network coverage or electricity; they can be expensive; and not everyone has access, especially in rural areas. Technology helps most when used wisely and fairly.",
            ],
            keyFacts: [
              {
                title: "Communication technology",
                statement:
                  "Tools that send messages and information over distance.",
              },
              {
                title: "Telephone",
                statement: "Carries voices — today mainly mobile phones.",
              },
              {
                title: "Radio",
                statement: "Sends sound programmes to many people at once.",
              },
              {
                title: "Internet",
                statement: "Connects computers worldwide for information and business.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Narok wants to know the price of maize in Nairobi before travelling to sell. Which technology helps most?",
              steps: [
                "He needs current information over a long distance.",
                "A mobile phone with internet or SMS gives market prices.",
              ],
              answer: "A mobile phone — it can send or receive market prices quickly",
            },
            commonMistakes: [
              "Thinking the internet is the same as a computer — the internet is the network, computers are the devices",
              "Believing radio needs electricity everywhere — many radios run on batteries or solar",
              "Assuming everyone has the same access to technology",
            ],
            realLifeLink:
              "M-Pesa on a mobile phone lets Kenyans pay school fees, buy goods and send money to family in other counties within minutes.",
            diagrams: [commTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Communication technology",
              statement:
                "Technology used to send messages, sound, pictures or data over distance.",
            },
            {
              kind: "definition",
              title: "Internet",
              statement:
                "A worldwide network that connects computers and shares information.",
            },
          ],
          questions: [
            q1(
              "pts5b-com-01",
              "foundation",
              "What is communication technology?",
              mcq(
                [
                  "Machines that only cook food",
                  "Technology that sends messages and information over distance",
                  "A type of battery",
                  "Tools for digging soil",
                ],
                1,
              ),
              "Technology that sends messages and information over distance",
              [
                "It connects people across distances.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5b-com-02",
              "foundation",
              "Which technology lets you talk to a friend in another town?",
              mcq(["A hoe", "A telephone or mobile phone", "A jiko", "A spade"], 1),
              "A telephone or mobile phone",
              [
                "Phones carry voices over distance.",
                "Pick the communication tool.",
              ],
            ),
            q1(
              "pts5b-com-03",
              "foundation",
              "Radio mainly sends — to many listeners.",
              mcq(["pictures", "sound programmes", "letters only", "parcels"], 1),
              "sound programmes",
              [
                "Radio carries sound, not pictures.",
                "Recall what radio sends.",
              ],
            ),
            q1(
              "pts5b-com-04",
              "foundation",
              "What does television send that radio does not?",
              mcq(
                ["Only sound",
                  "Pictures as well as sound",
                  "Nothing extra",
                  "Only text messages"],
                1,
              ),
              "Pictures as well as sound",
              [
                "Television combines sound and pictures.",
                "Compare TV and radio.",
              ],
            ),
            q1(
              "pts5b-com-05",
              "foundation",
              "Which technology connects computers all over the world?",
              mcq(["A radio", "The internet", "A drum", "A bicycle"], 1),
              "The internet",
              [
                "The internet links computers globally.",
                "Identify the worldwide network.",
              ],
            ),
            q1(
              "pts5b-com-06",
              "foundation",
              "M-Pesa is an example of — used on mobile phones.",
              mcq(
                ["a farming tool",
                  "mobile money / digital payment",
                  "a cooking stove",
                  "a school desk"],
                1,
              ),
              "mobile money / digital payment",
              [
                "M-Pesa sends and receives money by phone.",
                "Match the service to its use.",
              ],
            ),
            q1(
              "pts5b-com-07",
              "foundation",
              "Which of these is NOT a communication technology?",
              mcq(["Telephone", "Radio", "Internet", "Water pump"], 3),
              "Water pump",
              [
                "A water pump moves water; it does not send messages.",
                "Pick the odd one out.",
              ],
            ),
            q1(
              "pts5b-com-08",
              "foundation",
              "Before mobile phones, people in many Kenyan communities sent messages using —",
              mcq(
                ["the internet",
                  "drums, horns and messengers",
                  "satellites",
                  "computers"],
                1,
              ),
              "drums, horns and messengers",
              [
                "Traditional communication used drums and messengers.",
                "Recall early communication methods.",
              ],
            ),
            q1(
              "pts5b-com-09",
              "foundation",
              "A computer is mainly a device that —",
              mcq(
                [
                  "grows crops",
                  "stores and processes information",
                  "cooks food",
                  "pumps water",
                ],
                1,
              ),
              "stores and processes information",
              [
                "Computers store and process data.",
                "Recall the computer's role.",
              ],
            ),
            q1(
              "pts5b-com-10",
              "standard",
              "Name three communication technologies used in Kenya today.",
              text(
                "mobile phones, radio, television, internet, computers",
                "any three: phone, radio, TV, internet",
              ),
              "Any three: mobile phones, radio, television, internet",
              [
                "Name three correct technologies.",
                "Recall common examples.",
              ],
            ),
            q1(
              "pts5b-com-11",
              "standard",
              "How does a mobile phone help a farmer at a market?",
              text(
                "it lets the farmer check prices, call buyers and use M-Pesa to receive payment",
                "checks market prices and receives mobile money",
              ),
              "Checks prices, calls buyers and receives M-Pesa payments",
              [
                "Give real uses of a phone for farming.",
                "Link technology to daily life.",
              ],
            ),
            q1(
              "pts5b-com-12",
              "standard",
              "Explain the difference between the internet and a computer.",
              text(
                "the internet is the worldwide network of connected computers; a computer is a device that connects to it",
                "internet is the network, computer is the device",
              ),
              "The internet is the network; a computer is a device that uses it",
              [
                "Distinguish network from device.",
                "Explain the difference clearly.",
              ],
            ),
            q1(
              "pts5b-com-13",
              "standard",
              "Study the table. Which technology can reach listeners even where there is no electricity supply?",
              mcq(["Television", "Radio (battery or solar powered)", "Desktop computer", "Fax machine"], 1),
              "Radio (battery or solar powered)",
              [
                "Radios run on batteries or solar power.",
                "Read the table and think about power needs.",
              ],
              commTable,
            ),
            q1(
              "pts5b-com-14",
              "standard",
              "Give two benefits of using the internet for learning.",
              text(
                "it gives access to books, pictures and lessons from anywhere; it lets students research topics quickly",
                "access to information and fast research",
              ),
              "Access to information anywhere and fast research",
              [
                "Give two correct benefits.",
                "Link internet to learning.",
              ],
            ),
            q1(
              "pts5b-com-15",
              "standard",
              "Why might a family in a rural area not use the internet even though it exists?",
              text(
                "no network coverage, no electricity or devices, and cost of data or equipment",
                "no signal, power or money for devices and data",
              ),
              "No network coverage, electricity or affordable devices and data",
              [
                "Give practical barriers.",
                "Explain limited access.",
              ],
            ),
            q1(
              "pts5b-com-16",
              "standard",
              "Compare talking on a mobile phone and sending a letter. Give one advantage of the phone.",
              text(
                "the phone is instant — the message arrives in seconds over any distance; a letter takes days",
                "phone is faster than a letter",
              ),
              "The phone is instant; a letter takes days",
              [
                "Compare speed of the two methods.",
                "Give one correct advantage.",
              ],
            ),
            q1(
              "pts5b-com-17",
              "standard",
              "What is one way television helps learners in Kenya?",
              text(
                "it broadcasts lessons and educational programmes students can watch at home",
                "educational programmes teach lessons",
              ),
              "It broadcasts lessons and educational programmes",
              [
                "Name a learning use of TV.",
                "Link TV to education.",
              ],
            ),
            q1(
              "pts5b-com-18",
              "standard",
              "Why do people say 'the internet is a library that never closes'?",
              text(
                "it holds huge amounts of information available at any time of day or night to anyone connected",
                "it has endless information available any time",
              ),
              "It holds huge amounts of information available any time",
              [
                "Explain the metaphor.",
                "Describe the internet's information store.",
              ],
            ),
            bq({
              key: "pts5b-com-19",
              difficulty: "standard",
              prompt:
                "Match each technology to what it mainly does: telephone, radio, television, internet.",
              answer: text(
                "telephone: carries voices; radio: sends sound to many; television: sends pictures and sound; internet: shares information worldwide",
                "phone=voice, radio=sound, TV=pictures+sound, internet=information",
              ),
              finalAnswer:
                "Phone: voice. Radio: sound broadcast. TV: pictures and sound. Internet: worldwide information",
              steps: [
                [
                  "Match telephone and radio",
                  "Phone carries voices; radio broadcasts sound.",
                  "M1",
                ],
                [
                  "Match television and internet",
                  "TV sends pictures and sound; internet shares information.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for two correct matches and 1 for all four.",
              ],
            }),
            q1(
              "pts5b-com-20",
              "advanced",
              "A trader in Busia wants to sell maize to a buyer in Mombasa without travelling. Suggest two ways communication technology can help and explain each.",
              text(
                "mobile phone or internet to agree price and delivery; M-Pesa to receive payment safely from far away",
                "phone/internet for orders and M-Pesa for payment",
              ),
              "Phone/internet to communicate and M-Pesa to receive payment",
              [
                "Suggest two correct uses.",
                "Explain how each helps trade.",
              ],
            ),
            q1(
              "pts5b-com-21",
              "advanced",
              "Explain why a solar-powered radio is especially useful in rural Kenya.",
              text(
                "it needs no electricity grid — sunlight charges it — so it brings news, education and entertainment to off-grid homes",
                "solar charging works without grid electricity",
              ),
              "It runs on sunlight, so it works without grid electricity",
              [
                "Link solar power to off-grid use.",
                "Explain the benefit for rural areas.",
              ],
            ),
            q1(
              "pts5b-com-22",
              "advanced",
              "Some people worry that young people spend too much time on phones and computers. Give one benefit and one risk of heavy technology use for a student.",
              text(
                "benefit: fast access to learning information; risk: less time for reading, play and sleep, or exposure to harmful content",
                "benefit: learning access; risk: less physical activity/sleep or bad content",
              ),
              "Benefit: learning access. Risk: less sleep/activity or harmful content",
              [
                "Give one correct benefit and one risk.",
                "Balance the answer.",
              ],
            ),
            q1(
              "pts5b-com-23",
              "advanced",
              "During a disease outbreak, the government sends health messages by radio, TV and SMS. Explain why using several technologies at once is effective.",
              text(
                "different people have access to different devices and areas; using all channels reaches more people quickly with important information",
                "several channels reach more people in more places",
              ),
              "Several channels reach more people faster and in more places",
              [
                "Reason about coverage and reach.",
                "Explain the effectiveness.",
              ],
            ),
            q1(
              "pts5b-com-24",
              "advanced",
              "Evaluate the claim: 'Technology has made communication in Kenya worse.'",
              text(
                "the claim is wrong — phones and internet made communication faster and cheaper, though some people still lack access and face new problems like distraction",
                "mostly wrong — communication is faster and cheaper now, despite access gaps",
              ),
              "The claim is mostly wrong — communication is faster and cheaper now",
              [
                "Evaluate rather than agree fully.",
                "Acknowledge both gains and gaps.",
              ],
            ),
          ],
        }),

        /* -------- Concept 5: digital tools and safe use --------- */
        makeConcept({
          slug: "digital-tools-and-safe-use",
          title: "Digital tools and safe use",
          summary:
            "Use computers, phones and the internet wisely, and follow safety rules for passwords, personal information and online behaviour.",
          lesson: {
            objectives: [
              "Name digital tools such as computers, tablets and smartphones",
              "Describe good and bad uses of digital technology",
              "Apply safety rules for passwords, personal information and online behaviour",
            ],
            explanation: [
              "Digital tools are devices that work with digital information: computers, tablets, smartphones and the internet. They help us learn, communicate, do business and access services like M-Pesa. Used well, they save time and open many opportunities.",
              "Good digital habits include balancing screen time with sleep, exercise and face-to-face time; verifying information before believing or sharing it; and using technology for learning and helping others. Bad habits include sharing everything online, believing false messages, and letting screens replace real life.",
              "Safety rules are essential. Never share passwords, PINs or personal details like your full name, address or school with strangers online. Do not open links or files from unknown people — they can carry viruses or tricks. Be kind online: cyberbullying hurts just like bullying in person.",
              "If you see scary, rude or confusing content, do not click or respond — tell a parent or teacher. Keep devices in shared family spaces when possible, and charge them away from beds. Technology serves us best when we stay safe, honest and balanced.",
            ],
            keyFacts: [
              {
                title: "Digital tools",
                statement:
                  "Computers, tablets, smartphones and the internet.",
              },
              {
                title: "Password rule",
                statement: "Never share passwords or PINs, even with friends.",
              },
              {
                title: "Personal information",
                statement:
                  "Do not post your address, school or phone number publicly.",
              },
              {
                title: "Balance",
                statement:
                  "Limit screen time; keep sleep, exercise and real friendships.",
              },
            ],
            workedExample: {
              problem:
                "A classmate sends you a message asking for your M-Pesa PIN 'to test if the system works'. What should you do?",
              steps: [
                "A PIN is secret personal information.",
                "Never share it; tell an adult and block/report the sender.",
              ],
              answer: "Refuse to share the PIN and tell a parent or teacher",
            },
            commonMistakes: [
              "Thinking a password shared with a friend is safe",
              "Clicking links from strangers that may steal information",
              "Spending all free time on screens instead of sleep, play and family",
            ],
            realLifeLink:
              "Many Kenyans now pay bills and send money through M-Pesa on phones — protecting your PIN is as important as locking your house.",
            diagrams: [digitalSafetyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Digital tool",
              statement:
                "A device or service that works with digital information, like a computer or smartphone.",
            },
            {
              kind: "definition",
              title: "Digital citizenship",
              statement:
                "Using technology responsibly, safely and kindly.",
            },
          ],
          questions: [
            q1(
              "pts5b-dig-01",
              "foundation",
              "Which of these is a digital tool?",
              mcq(
                ["A wooden spoon",
                  "A smartphone",
                  "A bicycle",
                  "A water jug"],
                1,
              ),
              "A smartphone",
              [
                "A smartphone works with digital information.",
                "Pick the digital device.",
              ],
            ),
            q1(
              "pts5b-dig-02",
              "foundation",
              "What should you never share online?",
              mcq(
                [
                  "Your favourite food",
                  "Your password or PIN",
                  "A drawing you made",
                  "Your favourite song",
                ],
                1,
              ),
              "Your password or PIN",
              [
                "Passwords and PINs are secret.",
                "Recall the safety rule.",
              ],
            ),
            q1(
              "pts5b-dig-03",
              "foundation",
              "Cyberbullying is —",
              mcq(
                [
                  "sending kind messages",
                  "bullying someone using phones or the internet",
                  "sharing homework",
                  "downloading songs",
                ],
                1,
              ),
              "bullying someone using phones or the internet",
              [
                "It is bullying through digital means.",
                "Recall the meaning.",
              ],
            ),
            q1(
              "pts5b-dig-04",
              "foundation",
              "What should you do if a strange message or link arrives from an unknown person?",
              mcq(
                [
                  "Click it quickly",
                  "Open it and share it",
                  "Ignore it and tell an adult",
                  "Reply with your password",
                ],
                2,
              ),
              "Ignore it and tell an adult",
              [
                "Unknown links can be dangerous.",
                "Choose the safe action.",
              ],
            ),
            q1(
              "pts5b-dig-05",
              "foundation",
              "Why should you limit time spent on screens?",
              mcq(
                [
                  "Screens make you taller",
                  "Too much screen time harms eyes, sleep and health",
                  "Phones need charging only",
                  "It saves electricity only",
                ],
                1,
              ),
              "Too much screen time harms eyes, sleep and health",
              [
                "Balance protects health.",
                "Recall the reason.",
              ],
            ),
            q1(
              "pts5b-dig-06",
              "foundation",
              "Personal information you should NOT post publicly includes —",
              mcq(
                ["your home address or school name",
                  "a photo of a tree",
                  "your drawing",
                  "a recipe"],
                0,
              ),
              "your home address or school name",
              [
                "Address and school can endanger you.",
                "Pick the private detail.",
              ],
            ),
            q1(
              "pts5b-dig-07",
              "foundation",
              "A good password is —",
              mcq(
                ["your name and birthday",
                  "123456",
                  "a mix of letters, numbers and symbols kept secret",
                  "the word 'password'"],
                2,
              ),
              "a mix of letters, numbers and symbols kept secret",
              [
                "Strong passwords are hard to guess.",
                "Recall what makes a good password.",
              ],
            ),
            q1(
              "pts5b-dig-08",
              "foundation",
              "Being a good digital citizen means —",
              mcq(
                [
                  "being rude online",
                  "using technology safely, kindly and responsibly",
                  "sharing passwords freely",
                  "ignoring all rules",
                ],
                1,
              ),
              "using technology safely, kindly and responsibly",
              [
                "Digital citizenship = safe, kind, responsible use.",
                "Recall the meaning.",
              ],
            ),
            q1(
              "pts5b-dig-09",
              "foundation",
              "Before believing a shocking message online, you should —",
              mcq(
                ["share it immediately",
                  "check it on a trusted source or ask an adult",
                  "reply angrily",
                  "delete your account"],
                1,
              ),
              "check it on a trusted source or ask an adult",
              [
                "Verify before believing or sharing.",
                "Choose the careful action.",
              ],
            ),
            q1(
              "pts5b-dig-10",
              "standard",
              "Name two digital tools and one thing each is used for.",
              text(
                "computer/tablet/phone for learning or communication; internet for information",
                "any two with a correct use",
              ),
              "Any two, e.g. smartphone for calls and internet for research",
              [
                "Name two tools with correct uses.",
                "Match tools to uses.",
              ],
            ),
            q1(
              "pts5b-dig-11",
              "standard",
              "Explain why you should not share your M-Pesa PIN with anyone, even friends.",
              text(
                "the PIN protects your money; anyone with it can steal your funds, and friends can lose phones or be tricked",
                "PIN guards your money — sharing it risks theft",
              ),
              "The PIN protects your money; sharing it risks theft",
              [
                "Explain the financial risk.",
                "Give the safety reason.",
              ],
            ),
            q1(
              "pts5b-dig-12",
              "standard",
              "Give two good habits for using the internet.",
              text(
                "verify information before sharing; balance screen time with sleep and exercise",
                "check facts and limit screen time",
              ),
              "Verify information and balance screen time",
              [
                "Give two correct good habits.",
                "Recall positive digital behaviour.",
              ],
            ),
            q1(
              "pts5b-dig-13",
              "standard",
              "Study the table. What should you do if you receive rude messages online?",
              mcq(
                [
                  "Reply with insults",
                  "Share the messages publicly",
                  "Block the sender and tell an adult",
                  "Meet the sender offline",
                ],
                2,
              ),
              "Block the sender and tell an adult",
              [
                "Do not respond; get adult help.",
                "Read the safety rules.",
              ],
              digitalSafetyTable,
            ),
            q1(
              "pts5b-dig-14",
              "standard",
              "Why is it risky to open files or links sent by strangers?",
              text(
                "they may contain viruses that damage devices or tricks that steal passwords and personal information",
                "they can carry viruses or steal information",
              ),
              "They may carry viruses or steal information",
              [
                "Explain the two risks.",
                "Link unknown links to danger.",
              ],
            ),
            q1(
              "pts5b-dig-15",
              "standard",
              "A friend posts your photo without asking. Why is this wrong?",
              text(
                "it violates your privacy; you should ask before sharing someone's photo or personal details",
                "it breaks privacy — ask first",
              ),
              "It violates privacy; ask before sharing someone's photo",
              [
                "Explain the privacy issue.",
                "Give the correct behaviour.",
              ],
            ),
            q1(
              "pts5b-dig-16",
              "standard",
              "Compare reading a book and reading on a screen. Give one advantage of each.",
              text(
                "a book is easier on the eyes and needs no power; a screen gives access to many books and updates",
                "book: no power needed; screen: many books and links",
              ),
              "Book: easy on eyes, no power. Screen: many books and links",
              [
                "Give one correct advantage of each.",
                "Compare the two fairly.",
              ],
            ),
            q1(
              "pts5b-dig-17",
              "standard",
              "What does it mean to 'verify' information online?",
              text(
                "to check it against a trusted source before believing or sharing it",
                "check facts on a reliable source first",
              ),
              "To check information on a trusted source before believing it",
              [
                "Define verification.",
                "Recall the meaning.",
              ],
            ),
            q1(
              "pts5b-dig-18",
              "standard",
              "Why is it a good idea to keep phones and computers in shared family spaces?",
              text(
                "adults can watch what children access and help if bad content or strangers appear",
                "parents can monitor and protect children online",
              ),
              "Adults can monitor and protect children online",
              [
                "Explain the supervision benefit.",
                "Link shared spaces to safety.",
              ],
            ),
            bq({
              key: "pts5b-dig-19",
              difficulty: "standard",
              prompt:
                "List three safety rules for using phones or the internet.",
              answer: text(
                "never share passwords/PINs; do not post personal details; do not open unknown links; be kind online; tell an adult about bad content",
                "any three correct rules",
              ),
              finalAnswer: "Any three correct online safety rules",
              steps: [
                [
                  "State three rules",
                  "e.g. keep passwords secret, no personal details, avoid unknown links.",
                  "M1",
                ],
                [
                  "Ensure rules are safety-related",
                  "All must protect privacy, security or wellbeing.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for three correct rules and 1 mark if all are safety rules.",
              ],
            }),
            q1(
              "pts5b-dig-20",
              "advanced",
              "A scam message tells you that you have won money and asks for your M-Pesa PIN to 'release' it. Explain why this is a scam and what you should do.",
              text(
                "real prizes never need your PIN; it is a trick to steal money — do not reply, delete the message and tell an adult or M-Pesa",
                "scams ask for PINs; ignore and report to an adult",
              ),
              "It is a scam — never share a PIN; ignore and tell an adult",
              [
                "Explain why it is a scam.",
                "Give the correct action.",
              ],
            ),
            q1(
              "pts5b-dig-21",
              "advanced",
              "Explain how technology can help a student both at school and at home, giving one example for each.",
              text(
                "at school: research and online lessons on computers; at home: M-Pesa or phone to communicate and learn from family",
                "school: research/lessons; home: communication and learning",
              ),
              "School: research and lessons. Home: communication and learning",
              [
                "Give one correct example for each place.",
                "Link technology to real uses.",
              ],
            ),
            q1(
              "pts5b-dig-22",
              "advanced",
              "Discuss two ways heavy phone use could harm a student's health and suggest one way to reduce the harm.",
              text(
                "harms: eye strain and poor sleep from screens at night; reduced exercise and real friendships; reduce by setting screen-time limits and charging phones outside bedrooms",
                "eye strain, poor sleep, less exercise; limit screen time and charge away from bed",
              ),
              "Eye strain and poor sleep; limit screen time and charge away from bed",
              [
                "Give two correct harms.",
                "Suggest one practical fix.",
              ],
            ),
            q1(
              "pts5b-dig-23",
              "advanced",
              "Someone creates a fake account pretending to be a friend and asks for money. Explain how you would recognise and respond to this.",
              text(
                "check by calling the real friend through a known number; do not send money; tell an adult and report the fake account",
                "verify with the real friend first, never send money, tell an adult",
              ),
              "Verify through the real friend, never send money, tell an adult",
              [
                "Give a verification step.",
                "Give the safe response.",
              ],
            ),
            q1(
              "pts5b-dig-24",
              "advanced",
              "Evaluate the statement: 'The internet is dangerous, so children should never use it.'",
              text(
                "the statement is too extreme — the internet has dangers but also huge learning and communication benefits; with rules, supervision and balance it is safe and useful",
                "too extreme — with rules and supervision the internet is safe and useful",
              ),
              "Too extreme — with rules and supervision the internet is safe and useful",
              [
                "Evaluate both sides fairly.",
                "Conclude with a balanced judgement.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
