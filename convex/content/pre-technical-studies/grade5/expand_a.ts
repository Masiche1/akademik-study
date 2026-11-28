import { bq, flow, makeConcept, mcq, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 5 Pre-Technical Studies (Upper Primary) — expansion strand.
 * New strand: Energy and Machines — sources and forms of energy,
 * energy changes, machines powered by energy and safe energy use.
 * Question keys are prefixed "pts5a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const sourceTable = table(
  ["Energy source", "Example in Kenya", "Renewable?"],
  [
    ["The sun", "Solar panels and solar lamps", "Yes"],
    ["Wind", "Wind turbines", "Yes"],
    ["Water", "Dams like Masinga on the Tana River", "Yes"],
    ["Biomass", "Firewood, charcoal and biogas from cow dung", "Partly"],
    ["Fossil fuels", "Coal, oil and natural gas", "No"],
  ],
  "Sources of energy",
);

const formTable = table(
  ["Form of energy", "Example we meet"],
  [
    ["Light", "Sunlight and torch light"],
    ["Heat", "A fire or hot soup"],
    ["Sound", "A drum or a radio"],
    ["Movement", "A running child or a moving car"],
    ["Electrical", "Electricity in wires and batteries"],
    ["Chemical", "Food, fuel and batteries"],
  ],
  "Forms of energy",
);

const machineTable = table(
  ["Machine", "Energy used", "Work it helps with"],
  [
    ["Hand pump", "Muscle energy", "Lifting water from a well"],
    ["Solar lamp", "Sunlight stored in a battery", "Lighting a room at night"],
    ["Electric fan", "Electrical energy", "Moving air to cool a room"],
    ["Diesel generator", "Chemical energy in diesel", "Making electricity"],
    ["Maize mill", "Electrical energy", "Grinding maize into flour"],
  ],
  "Machines and the energy they use",
);

const safetyTable = table(
  ["Danger", "Safe action"],
  [
    ["Damaged or wet electric cable", "Keep away and tell an adult"],
    ["Electric appliance near water", "Keep it dry and switch it off"],
    [
      "Unattended fire or charcoal stove",
      "Always watch it; keep away from children",
    ],
    ["Fuel like paraffin", "Store it away from heat and flames"],
  ],
  "Energy dangers and how to stay safe",
);

/* ------------------------------------------------------------------ */
/* Strand: Energy and Machines                                          */
/* ------------------------------------------------------------------ */

export const energyAndMachines5: StrandSeed = {
  slug: "energy-and-machines",
  title: "Energy and Machines",
  subStrands: [
    {
      slug: "sources-and-forms-of-energy",
      title: "Sources and Forms of Energy",
      description:
        "Identify sources of energy such as the sun, wind, water and fuels, and describe the main forms energy takes.",
      concepts: [
        makeConcept({
          slug: "sources-of-energy",
          title: "Sources of energy",
          summary:
            "Describe natural and fuel energy sources and tell renewable sources from non-renewable ones.",
          lesson: {
            objectives: [
              "Define energy as the ability to do work",
              "Name sources of energy used in Kenya",
              "Classify sources as renewable or non-renewable",
            ],
            explanation: [
              "Energy is the ability to do work — to move things, make light, make heat or make sound. We get energy from many sources: the sun, wind, flowing water, firewood, charcoal, fuels like petrol and diesel, and even the food we eat.",
              "Some sources can be replaced quickly and will not run out: the sun, wind and water are renewable. Others take millions of years to form and once used up they are gone: coal, oil and natural gas are non-renewable. Firewood and charcoal come from trees, so we must not waste them or forests will disappear.",
              "Kenya is rich in renewable energy. Sunshine is strong almost everywhere, so solar panels and solar lamps are common. The Rift Valley has geothermal energy from hot rocks underground. Dams on rivers such as the Tana produce hydroelectric power, and wind farms turn wind into electricity. Many homes still use firewood, charcoal and paraffin.",
              "Choosing energy sources wisely matters. Renewable sources like sun and wind do not pollute the air and will never run out. Biomass like cow dung can make biogas, which is cleaner than burning firewood.",
            ],
            keyFacts: [
              {
                title: "Energy",
                statement:
                  "The ability to do work — make light, heat, sound or movement.",
              },
              {
                title: "Renewable",
                statement:
                  "Sources that are replaced quickly: sun, wind, water.",
              },
              {
                title: "Non-renewable",
                statement: "Sources that run out: coal, oil, natural gas.",
              },
              {
                title: "Kenya's energy",
                statement:
                  "Solar, geothermal, hydroelectric, biomass and some fossil fuels.",
              },
            ],
            workedExample: {
              problem:
                "A school wants electricity that will never run out and does not pollute. Which source should it choose?",
              steps: [
                "It needs a source that is replaced and clean.",
                "Solar or wind energy fits best in Kenya.",
              ],
              answer: "Solar or wind energy — renewable and clean",
            },
            commonMistakes: [
              "Calling firewood renewable — trees take many years to grow",
              "Thinking electricity itself is a source; it is a form of energy made from sources",
              "Believing the sun is only good for warmth — it can make electricity and light",
            ],
            realLifeLink:
              "Many Kenyan homes now use solar lamps instead of kerosene lamps, and Masinga Dam on the Tana River supplies much of the country's electricity.",
            diagrams: [sourceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Energy",
              statement:
                "The ability to do work, such as making light, heat, sound or movement.",
            },
            {
              kind: "definition",
              title: "Renewable source",
              statement:
                "An energy source that is replaced naturally and will not run out.",
            },
            {
              kind: "definition",
              title: "Non-renewable source",
              statement:
                "An energy source that is used up and cannot be replaced in our lifetime.",
            },
          ],
          questions: [
            q1(
              "pts5a-src-01",
              "foundation",
              "What is energy?",
              mcq(
                [
                  "The ability to do work",
                  "A type of machine",
                  "A kind of fuel",
                  "Something that only moves",
                ],
                0,
              ),
              "The ability to do work",
              [
                "Energy is the ability to do work.",
                "Recall the definition of energy.",
              ],
            ),
            q1(
              "pts5a-src-02",
              "foundation",
              "Which of these is a source of energy?",
              mcq(["A pencil", "The sun", "A ruler", "A notebook"], 1),
              "The sun",
              [
                "The sun gives light and heat energy.",
                "Pick the natural energy source.",
              ],
            ),
            q1(
              "pts5a-src-03",
              "foundation",
              "Which energy source is renewable?",
              mcq(["Coal", "Oil", "Wind", "Natural gas"], 2),
              "Wind",
              [
                "Wind keeps blowing and is not used up.",
                "Renewable means it will not run out.",
              ],
            ),
            q1(
              "pts5a-src-04",
              "foundation",
              "Which is a non-renewable energy source?",
              mcq(["Sunlight", "Charcoal", "Rainwater", "Coal"], 3),
              "Coal",
              [
                "Coal took millions of years to form and runs out when used.",
                "Identify the fossil fuel.",
              ],
            ),
            q1(
              "pts5a-src-05",
              "foundation",
              "Solar panels on a roof use energy from the —",
              mcq(["moon", "sun", "wind", "soil"], 1),
              "sun",
              [
                "Solar panels collect energy from sunlight.",
                "Solar means sun.",
              ],
            ),
            q1(
              "pts5a-src-06",
              "foundation",
              "Geothermal energy comes from —",
              mcq(
                [
                  "hot rocks deep underground",
                  "rain clouds",
                  "the moon",
                  "the sea surface",
                ],
                0,
              ),
              "hot rocks deep underground",
              [
                "Geothermal means earth heat from underground.",
                "Recall where geothermal energy is found.",
              ],
            ),
            q1(
              "pts5a-src-07",
              "foundation",
              "Hydroelectric power uses the energy of —",
              mcq(
                ["flowing water", "blowing wind", "burning wood", "sunlight"],
                0,
              ),
              "flowing water",
              [
                "Hydro means water; dams use flowing water.",
                "Match the source to its name.",
              ],
            ),
            q1(
              "pts5a-src-08",
              "foundation",
              "Biomass energy can be made from —",
              mcq(
                [
                  "firewood, charcoal and cow dung",
                  "plastic bags",
                  "metal scraps",
                  "glass",
                ],
                0,
              ),
              "firewood, charcoal and cow dung",
              [
                "Biomass is energy stored in living or once-living material.",
                "Recall examples of biomass.",
              ],
            ),
            q1(
              "pts5a-src-09",
              "foundation",
              "A solar lantern gives light at night. Where did its energy originally come from?",
              mcq(["the moon", "the sun", "the wind", "petrol"], 1),
              "the sun",
              [
                "Solar lanterns store sunlight in batteries during the day.",
                "Trace the original source.",
              ],
            ),
            q1(
              "pts5a-src-10",
              "foundation",
              "The food we eat gives our bodies energy. Which type of energy source is food?",
              mcq(["Fossil fuel", "Biomass", "Geothermal", "Hydro"], 1),
              "Biomass",
              [
                "Food is biomass — energy stored in living things.",
                "Food comes from plants and animals.",
              ],
            ),
            q1(
              "pts5a-src-11",
              "standard",
              "Classify these sources as renewable or non-renewable: sun, coal, wind, oil.",
              text(
                "renewable: sun and wind; non-renewable: coal and oil",
                "sun, wind renewable; coal, oil non-renewable",
              ),
              "Sun and wind are renewable; coal and oil are non-renewable",
              [
                "Sun and wind renew naturally; coal and oil are fossil fuels.",
                "Sort each source into the two groups.",
              ],
            ),
            q1(
              "pts5a-src-12",
              "standard",
              "Why is solar energy a good choice for many Kenyan homes?",
              text(
                "Kenya gets strong sunshine most of the year, so solar energy is plentiful and clean",
                "because the sun shines a lot and solar does not pollute",
              ),
              "Kenya has strong sunshine, so solar energy is plentiful and clean",
              [
                "Kenya is near the equator with strong sun; solar is clean.",
                "Give a reason tied to Kenya's climate.",
              ],
            ),
            q1(
              "pts5a-src-13",
              "standard",
              "State two advantages of using renewable energy sources.",
              text(
                "they do not run out; they are clean and do not pollute",
                "never run out and do not pollute the air",
              ),
              "They do not run out and they do not pollute",
              [
                "Give any two correct advantages.",
                "Recall the benefits of renewable energy.",
              ],
            ),
            q1(
              "pts5a-src-14",
              "standard",
              "Why is coal called a non-renewable energy source?",
              text(
                "it took millions of years to form and once it is used up it cannot be replaced",
                "it is a fossil fuel that runs out when used",
              ),
              "It took millions of years to form and cannot be replaced when used up",
              [
                "Coal is a fossil fuel formed over millions of years.",
                "Explain why it will run out.",
              ],
            ),
            q1(
              "pts5a-src-15",
              "standard",
              "Study the table. Which source is partly renewable because it depends on trees?",
              mcq(["The sun", "Wind", "Water", "Biomass"], 3),
              "Biomass",
              [
                "Biomass comes from trees and plants, so it is only partly renewable.",
                "Read the table carefully.",
              ],
              sourceTable,
            ),
            q1(
              "pts5a-src-16",
              "standard",
              "Why is burning too much firewood and charcoal a problem?",
              text(
                "it causes deforestation, soil erosion and indoor air pollution",
                "trees are cut down and smoke harms health",
              ),
              "It causes deforestation, soil erosion and air pollution",
              [
                "Trees are cut faster than they grow; smoke pollutes air.",
                "Link fuel use to environment and health.",
              ],
            ),
            q1(
              "pts5a-src-17",
              "standard",
              "A biogas plant uses cow dung to produce gas for cooking. What energy source is cow dung?",
              mcq(["Geothermal", "Fossil fuel", "Biomass", "Nuclear"], 2),
              "Biomass",
              [
                "Cow dung is biomass energy.",
                "Match dung to the right source.",
              ],
            ),
            q1(
              "pts5a-src-18",
              "standard",
              "Compare solar energy and firewood as sources of energy. Give one advantage of solar.",
              text(
                "solar does not run out and does not produce smoke; firewood runs out and pollutes",
                "solar is renewable and clean, firewood causes deforestation",
              ),
              "Solar is renewable and clean; firewood runs out and pollutes",
              [
                "State one correct advantage of solar over firewood.",
                "Compare the two sources.",
              ],
            ),
            q1(
              "pts5a-src-19",
              "standard",
              "Masinga Dam on the Tana River produces electricity. Which energy source does it use?",
              mcq(["Wind", "Sunlight", "Flowing water", "Coal"], 2),
              "Flowing water",
              [
                "The dam uses the energy of water flowing through turbines.",
                "Match the dam to its energy source.",
              ],
            ),
            bq({
              key: "pts5a-src-20",
              difficulty: "standard",
              prompt:
                "List three renewable energy sources and one non-renewable energy source.",
              answer: text(
                "renewable: sun, wind, water (or geothermal); non-renewable: coal, oil or natural gas",
                "sun, wind, water; coal",
              ),
              finalAnswer:
                "Any three of sun, wind, water, geothermal; and coal, oil or gas",
              steps: [
                [
                  "Name three renewable sources",
                  "Sun, wind, water or geothermal.",
                  "M1",
                ],
                [
                  "Name one non-renewable source",
                  "Coal, oil or natural gas.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for any three renewable sources and 1 mark for a non-renewable one.",
              ],
            }),
            bq({
              key: "pts5a-src-21",
              difficulty: "standard",
              prompt:
                "A family uses firewood for cooking every day and the nearby trees are disappearing. Explain two problems this causes and suggest one solution.",
              answer: text(
                "deforestation and soil erosion or smoke pollution; use biogas, solar cooker or plant more trees",
                "trees are cut down and smoke harms health; use biogas or solar cooking",
              ),
              finalAnswer:
                "Deforestation and pollution; use biogas, solar or plant trees",
              steps: [
                [
                  "Explain one problem",
                  "Deforestation, soil erosion or air pollution.",
                  "M1",
                ],
                [
                  "Explain a second problem or the solution",
                  "Second problem or a clean alternative.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two correct problems plus a sensible solution.",
              ],
            }),
            q1(
              "pts5a-src-22",
              "advanced",
              "A remote village has no electricity and few trees left for firewood. Suggest two renewable energy options and explain why each suits the village.",
              text(
                "solar lamps or solar pumps because Kenya has strong sun; biogas from cow dung if the village keeps cattle",
                "solar because of strong sunshine; biogas from cattle dung",
              ),
              "Solar energy (strong sun) and biogas (cow dung) suit the village",
              [
                "Give two renewable options tied to local resources.",
                "Reason about what the village has available.",
              ],
            ),
            q1(
              "pts5a-src-23",
              "advanced",
              "Why is it important for Kenya to develop more renewable energy such as solar and geothermal?",
              text(
                "they do not run out, reduce pollution and dependence on imported fuels like oil",
                "they are clean, renewable and reduce fuel imports",
              ),
              "They are clean, will not run out and reduce dependence on imported fuels",
              [
                "Give reasons beyond just 'clean'.",
                "Evaluate benefits of renewables for Kenya.",
              ],
            ),
            q1(
              "pts5a-src-24",
              "advanced",
              "A government must choose between building a coal power station and a solar farm to supply a town. Give one reason for each choice and say which you would support.",
              text(
                "coal is cheap and works day and night but pollutes and runs out; solar is clean and renewable but needs sun and batteries; support solar for sustainability",
                "coal works always but pollutes; solar is clean but needs storage; solar is better long-term",
              ),
              "Coal works continuously but pollutes; solar is clean and renewable; solar is better long-term",
              [
                "Give a reason for and against each option.",
                "Make and justify a choice.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "forms-of-energy",
          title: "Forms of energy",
          summary:
            "Identify the main forms of energy — light, heat, sound, movement, electrical and chemical.",
          lesson: {
            objectives: [
              "Name the main forms of energy",
              "Give examples of each form",
              "Match devices to the energy they produce",
            ],
            explanation: [
              "Energy appears in different forms. Light energy lets us see — the sun and bulbs give light. Heat energy makes things warm — a fire, hot soup or the sun's warmth. Sound energy is what we hear — drums, voices and radios.",
              "Movement energy (also called kinetic energy) is the energy of moving things — a running child, a moving car or flowing water. Electrical energy flows through wires and powers our appliances. Chemical energy is stored in things like food, fuel and batteries and is released when they are used.",
              "Many devices change one form of energy into another. A torch changes electrical energy from the battery into light (and a little heat). A radio changes electrical energy into sound. A fan changes electrical energy into movement.",
              "Learning the forms helps us understand how machines and nature work. It also helps us choose the right energy for a job — light for seeing, heat for cooking, movement for transport.",
            ],
            keyFacts: [
              {
                title: "Light",
                statement: "Energy we see with — from the sun or bulbs.",
              },
              {
                title: "Heat",
                statement:
                  "Energy that makes things warm — from fires or the sun.",
              },
              {
                title: "Sound",
                statement: "Energy we hear — from drums, voices and radios.",
              },
              {
                title: "Movement",
                statement: "Energy of moving things — cars, water, people.",
              },
              {
                title: "Electrical",
                statement: "Energy that flows in wires and powers machines.",
              },
              {
                title: "Chemical",
                statement: "Energy stored in food, fuel and batteries.",
              },
            ],
            workedExample: {
              problem: "What form of energy does a radio give out?",
              steps: [
                "A radio uses electrical energy from the socket or battery.",
                "It produces sound we can hear.",
              ],
              answer: "Sound energy",
            },
            commonMistakes: [
              "Calling electricity a form of energy only — it is also a way of carrying energy",
              "Forgetting that heat is a form of energy, not just 'hotness'",
              "Thinking batteries contain light or sound energy — they store chemical energy",
            ],
            realLifeLink:
              "Almost every appliance at home changes energy forms: a bulb makes light, a kettle makes heat, a speaker makes sound.",
            diagrams: [formTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Forms of energy",
              statement:
                "Light, heat, sound, movement, electrical and chemical are the main forms.",
            },
            {
              kind: "principle",
              title: "Energy changes form",
              statement:
                "Devices usually change one form of energy into another useful form.",
            },
            {
              kind: "definition",
              title: "Chemical energy",
              statement:
                "Energy stored in food, fuel and batteries, released when used.",
            },
          ],
          questions: [
            q1(
              "pts5a-form-01",
              "foundation",
              "Which form of energy lets us see?",
              mcq(["Sound", "Light", "Heat", "Movement"], 1),
              "Light",
              [
                "We see with light energy.",
                "Match the sense to the energy form.",
              ],
            ),
            q1(
              "pts5a-form-02",
              "foundation",
              "A burning fire gives mainly —",
              mcq(
                [
                  "light and heat",
                  "sound only",
                  "movement",
                  "electrical energy",
                ],
                0,
              ),
              "light and heat",
              [
                "A fire makes us warm and lets us see at night.",
                "Recall what a fire produces.",
              ],
            ),
            q1(
              "pts5a-form-03",
              "foundation",
              "Which form of energy do we hear?",
              mcq(["Light", "Chemical", "Sound", "Electrical"], 2),
              "Sound",
              [
                "Sound energy is what we hear.",
                "Match hearing to the energy form.",
              ],
            ),
            q1(
              "pts5a-form-04",
              "foundation",
              "The energy of a moving car is called —",
              mcq(
                [
                  "light energy",
                  "movement energy",
                  "sound energy",
                  "heat energy",
                ],
                1,
              ),
              "movement energy",
              [
                "Moving things have movement (kinetic) energy.",
                "Recall the energy of moving things.",
              ],
            ),
            q1(
              "pts5a-form-05",
              "foundation",
              "Which appliance uses electrical energy?",
              mcq(["A drum", "A candle", "An electric fan", "A whistle"], 2),
              "An electric fan",
              [
                "The fan is plugged into electricity.",
                "Spot the electric appliance.",
              ],
            ),
            q1(
              "pts5a-form-06",
              "foundation",
              "Food and batteries store which form of energy?",
              mcq(
                [
                  "Chemical energy",
                  "Light energy",
                  "Sound energy",
                  "Wind energy",
                ],
                0,
              ),
              "Chemical energy",
              [
                "Chemical energy is stored and released when used.",
                "Recall stored energy.",
              ],
            ),
            q1(
              "pts5a-form-07",
              "foundation",
              "Which device changes electrical energy into light?",
              mcq(["A radio", "A bulb", "A kettle", "A fan"], 1),
              "A bulb",
              [
                "A bulb uses electricity to make light.",
                "Match the device to its output.",
              ],
            ),
            q1(
              "pts5a-form-08",
              "foundation",
              "What form of energy does the sun give us?",
              mcq(["Only heat", "Only sound", "Light and heat", "Movement"], 2),
              "Light and heat",
              [
                "The sun gives both light and heat.",
                "Recall the sun's two main forms.",
              ],
            ),
            q1(
              "pts5a-form-09",
              "standard",
              "A radio plugged into the wall produces which form of energy?",
              mcq(["Light", "Movement", "Sound", "Chemical"], 2),
              "Sound",
              [
                "A radio turns electrical energy into sound.",
                "Identify the useful output.",
              ],
            ),
            q1(
              "pts5a-form-10",
              "standard",
              "A fan converts electrical energy mainly into —",
              mcq(
                ["heat only", "movement of air", "light", "chemical energy"],
                1,
              ),
              "movement of air",
              ["A fan moves air to cool us.", "Match device to output form."],
            ),
            q1(
              "pts5a-form-11",
              "standard",
              "Study the table. A kettle converts electrical energy into which form?",
              mcq(["Light", "Sound", "Movement", "Heat"], 3),
              "Heat",
              [
                "A kettle boils water, producing heat.",
                "Read the pattern in the table.",
              ],
              table(
                ["Device", "Energy used", "Useful output"],
                [
                  ["Bulb", "Electrical", "Light"],
                  ["Radio", "Electrical", "Sound"],
                  ["Fan", "Electrical", "Movement of air"],
                  ["Kettle", "Electrical", "?"],
                ],
              ),
            ),
            q1(
              "pts5a-form-12",
              "foundation",
              "Name any three forms of energy.",
              text(
                "light, heat, sound",
                "light heat sound movement electrical chemical",
              ),
              "Any three: light, heat, sound, movement, electrical, chemical",
              [
                "Name any three correct forms.",
                "Recall the list of energy forms.",
              ],
            ),
            q1(
              "pts5a-form-13",
              "standard",
              "What is the difference between light energy and heat energy?",
              text(
                "light energy lets us see while heat energy makes things warm",
                "light is for seeing, heat is for warming",
              ),
              "Light lets us see; heat makes things warm",
              ["Give the function of each form.", "Compare the two forms."],
            ),
            q1(
              "pts5a-form-14",
              "standard",
              "A candle flame produces which two forms of energy?",
              mcq(
                [
                  "Sound and movement",
                  "Light and heat",
                  "Chemical only",
                  "Electrical",
                ],
                1,
              ),
              "Light and heat",
              [
                "A candle flame gives light and heat.",
                "Think of what a flame does.",
              ],
            ),
            q1(
              "pts5a-form-15",
              "foundation",
              "Which of these is NOT a form of energy?",
              mcq(["Light", "Heat", "Sound", "Paper"], 3),
              "Paper",
              [
                "Paper is a material, not an energy form.",
                "Eliminate the material.",
              ],
            ),
            q1(
              "pts5a-form-16",
              "foundation",
              "A speaker changes electrical energy into —",
              mcq(["light", "sound", "movement only", "chemical energy"], 1),
              "sound",
              ["A speaker produces sound waves.", "Match device to output."],
            ),
            bq({
              key: "pts5a-form-17",
              difficulty: "standard",
              prompt:
                "Match each device to the form of energy it produces: bulb, kettle, drum, moving bicycle.",
              answer: text(
                "bulb-light, kettle-heat, drum-sound, bicycle-movement",
                "light, heat, sound, movement in that order",
              ),
              finalAnswer:
                "Bulb-light, kettle-heat, drum-sound, bicycle-movement",
              steps: [
                ["Identify bulb output", "Light energy.", "M1"],
                [
                  "Identify kettle, drum, bicycle outputs",
                  "Heat, sound and movement respectively.",
                  "A1",
                ],
              ],
              notes: ["Award 1 mark if at least three matches are correct."],
            }),
            bq({
              key: "pts5a-form-18",
              difficulty: "standard",
              prompt:
                "Describe the energy change in a torch: what goes in and what comes out?",
              answer: text(
                "chemical energy from the battery goes in and light (plus a little heat) comes out",
                "battery chemical energy becomes light energy",
              ),
              finalAnswer:
                "Chemical energy from the battery becomes light energy",
              steps: [
                [
                  "Identify input energy",
                  "Chemical energy stored in the battery.",
                  "M1",
                ],
                ["Identify output energy", "Light (and some heat).", "A1"],
              ],
            }),
            q1(
              "pts5a-form-19",
              "foundation",
              "Which device converts movement energy into sound energy?",
              mcq(
                [
                  "An electric bulb",
                  "A drum or guitar",
                  "A fridge",
                  "A solar panel",
                ],
                1,
              ),
              "A drum or guitar",
              [
                "Hitting a drum makes sound from movement.",
                "Think of what vibrates.",
              ],
            ),
            q1(
              "pts5a-form-20",
              "standard",
              "Why does an electric bulb feel warm after it has been on for a while?",
              text(
                "some of the electrical energy is changed into heat energy as well as light",
                "it produces heat as well as light",
              ),
              "Some electrical energy becomes heat energy",
              [
                "Not all energy becomes light; some becomes heat.",
                "Explain the extra warmth.",
              ],
            ),
            q1(
              "pts5a-form-21",
              "advanced",
              "Trace the energy changes in a simple electric circuit powering a bulb: battery to bulb.",
              text(
                "chemical energy in the battery becomes electrical energy, which becomes light (and heat) in the bulb",
                "chemical to electrical to light",
              ),
              "Chemical (battery) → electrical → light (+ heat)",
              [
                "Name each stage of the energy change.",
                "Trace the full chain.",
              ],
            ),
            q1(
              "pts5a-form-22",
              "advanced",
              "A kettle uses 1 unit of electrical energy but only 0.7 units go into heating water. Where does the rest go? Explain.",
              text(
                "about 0.3 units become heat that warms the kettle and the air — useful work is never 100 percent efficient",
                "the rest is wasted as heat warming the kettle and surroundings",
              ),
              "The rest becomes heat that warms the kettle and air; machines are not 100 percent efficient",
              [
                "Account for the 'missing' energy.",
                "Reason about energy losses.",
              ],
            ),
            q1(
              "pts5a-form-23",
              "advanced",
              "Your body gets energy from food (chemical). Trace two energy changes that let you kick a ball.",
              text(
                "chemical energy in food is released to the muscles, which change it into movement energy of the leg and ball",
                "food chemical energy becomes muscle movement energy",
              ),
              "Chemical energy in food → movement energy in muscles and ball",
              [
                "Link food to muscle action.",
                "Trace the energy chain step by step.",
              ],
            ),
            q1(
              "pts5a-form-24",
              "advanced",
              "Two students argue: 'A battery contains electrical energy' versus 'A battery contains chemical energy'. Who is right and why?",
              text(
                "the second student is right — a battery stores chemical energy that is changed into electrical energy when used",
                "battery stores chemical energy, released as electrical energy",
              ),
              "The battery stores chemical energy, changed to electrical energy when used",
              [
                "Distinguish stored energy from the form it becomes.",
                "Judge both claims and explain.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "energy-changes",
          title: "Energy changes",
          summary:
            "Describe how energy changes from one form to another in natural processes and machines.",
          lesson: {
            objectives: [
              "Explain what an energy change is",
              "Describe energy changes in natural processes like photosynthesis and dams",
              "Identify useful output and wasted energy in devices",
            ],
            explanation: [
              "An energy change happens when energy turns from one form into another. Nothing is created or destroyed — energy just changes its form. A torch does not 'make' light from nothing; it changes chemical energy into light.",
              "Nature is full of energy changes. Plants change light energy from the sun into chemical energy stored in food through photosynthesis. Animals then change that chemical energy into movement. A hydroelectric dam changes the movement energy of flowing water into electrical energy.",
              "Machines also change energy. A car engine changes chemical energy in petrol or diesel into movement energy (plus heat and sound). A wind turbine changes the movement energy of wind into electricity. A solar cooker changes light energy into heat for cooking.",
              "In every energy change some energy becomes useful and some is wasted, usually as heat. The useful part does the job we want; the wasted part warms the machine and surroundings. No machine uses 100 percent of its energy usefully.",
            ],
            keyFacts: [
              {
                title: "Energy change",
                statement:
                  "Energy turning from one form into another; it is not created or destroyed.",
              },
              {
                title: "Photosynthesis",
                statement:
                  "Plants change light energy into chemical energy (food).",
              },
              {
                title: "Hydroelectric power",
                statement:
                  "Flowing water's movement energy becomes electrical energy.",
              },
              {
                title: "Wasted energy",
                statement:
                  "Much of it becomes heat; machines are never 100 percent efficient.",
              },
            ],
            workedExample: {
              problem:
                "Describe the energy changes in a hydroelectric power station like Masinga Dam.",
              steps: [
                "Water in the dam has movement energy.",
                "Water flows through turbines, which spin generators.",
                "Generators change movement energy into electrical energy.",
              ],
              answer: "Movement energy of water → electrical energy",
            },
            commonMistakes: [
              "Saying machines 'create' energy — they only change its form",
              "Forgetting the wasted heat in every energy change",
              "Writing energy chains backwards — always start from the source",
            ],
            realLifeLink:
              "The electricity in your home starts as movement energy of water or wind, becomes electrical energy in the grid, then becomes light, heat or movement in your appliances.",
            diagrams: [
              flow(
                "Energy chain: sun to food",
                [
                  ["Sunlight", "Light energy reaches plants."],
                  [
                    "Photosynthesis",
                    "Plants change light into chemical energy (food).",
                  ],
                  ["We eat food", "Our bodies release chemical energy."],
                  ["Movement", "Muscles change it into movement energy."],
                ],
                {
                  caption:
                    "Energy changes form at every stage but is never created or destroyed.",
                },
              ),
            ],
          },
          principles: [
            {
              kind: "principle",
              title: "Energy changes form",
              statement:
                "Energy changes from one form to another; it is not created or destroyed.",
            },
            {
              kind: "principle",
              title: "Useful and wasted energy",
              statement:
                "Each change gives a useful output plus wasted energy, mostly heat.",
            },
            {
              kind: "principle",
              title: "Energy chains",
              statement:
                "Energy moves through a chain of changes from source to useful output.",
            },
          ],
          questions: [
            q1(
              "pts5a-ch-01",
              "foundation",
              "What is an energy change?",
              mcq(
                [
                  "Energy turning from one form into another",
                  "Making energy from nothing",
                  "Losing all the energy",
                  "A kind of machine",
                ],
                0,
              ),
              "Energy turning from one form into another",
              [
                "Energy changes form; it is not created or destroyed.",
                "Recall the meaning of energy change.",
              ],
            ),
            q1(
              "pts5a-ch-02",
              "foundation",
              "Which of these shows an energy change?",
              mcq(
                [
                  "A torch lighting up",
                  "A stone lying still",
                  "A closed book",
                  "A cup of water",
                ],
                0,
              ),
              "A torch lighting up",
              [
                "The torch changes battery energy into light.",
                "Spot the process that uses energy.",
              ],
            ),
            q1(
              "pts5a-ch-03",
              "foundation",
              "In photosynthesis, plants change light energy into —",
              mcq(
                [
                  "sound energy",
                  "chemical energy in food",
                  "movement energy",
                  "electrical energy",
                ],
                1,
              ),
              "chemical energy in food",
              [
                "Plants store sunlight as chemical energy in food.",
                "Recall what photosynthesis stores.",
              ],
            ),
            q1(
              "pts5a-ch-04",
              "foundation",
              "A wind turbine changes the movement energy of wind into —",
              mcq(["heat", "light", "electrical energy", "sound"], 2),
              "electrical energy",
              ["Wind turbines make electricity.", "Match turbine to output."],
            ),
            q1(
              "pts5a-ch-05",
              "foundation",
              "A car engine changes chemical energy in fuel mainly into —",
              mcq(
                [
                  "movement energy",
                  "light energy",
                  "sound energy only",
                  "chemical energy",
                ],
                0,
              ),
              "movement energy",
              ["The engine makes the car move.", "Identify the useful output."],
            ),
            q1(
              "pts5a-ch-06",
              "foundation",
              "When you rub your hands together fast, they become warm. What energy change happens?",
              mcq(
                [
                  "Movement energy becomes heat energy",
                  "Heat becomes movement",
                  "Light becomes sound",
                  "Chemical becomes electrical",
                ],
                0,
              ),
              "Movement energy becomes heat energy",
              [
                "Rubbing is movement; warmth is heat.",
                "Identify input and output.",
              ],
            ),
            q1(
              "pts5a-ch-07",
              "foundation",
              "A solar cooker changes light energy into —",
              mcq(
                ["sound", "movement", "heat for cooking", "chemical energy"],
                2,
              ),
              "heat for cooking",
              [
                "A solar cooker uses sunlight to heat food.",
                "Match the device to its output.",
              ],
            ),
            q1(
              "pts5a-ch-08",
              "foundation",
              "In every energy change, some energy is usually wasted as —",
              mcq(["light", "sound", "heat", "movement"], 2),
              "heat",
              [
                "Wasted energy mostly becomes heat.",
                "Recall the usual waste form.",
              ],
            ),
            q1(
              "pts5a-ch-09",
              "standard",
              "Study the flow chart. What form of energy does the hydroelectric dam produce?",
              mcq(["Heat", "Electrical energy", "Sound", "Light"], 1),
              "Electrical energy",
              [
                "Generators change movement energy into electrical energy.",
                "Read the final stage of the chain.",
              ],
              flow("Making electricity at a dam", [
                ["Water stored", "Water behind the dam."],
                ["Water flows", "Water spins the turbines."],
                ["Generators spin", "Movement becomes electricity."],
                ["?", "Electricity goes to homes"],
              ]),
            ),
            q1(
              "pts5a-ch-10",
              "standard",
              "Describe the energy change in a bicycle dynamo (generator) lamp.",
              text(
                "movement energy from pedalling becomes electrical energy, then light energy in the lamp",
                "movement to electrical to light",
              ),
              "Movement → electrical → light",
              ["Name each stage of the change.", "Trace the energy chain."],
            ),
            q1(
              "pts5a-ch-11",
              "standard",
              "A microphone changes sound energy into —",
              mcq(["light", "electrical energy", "heat", "movement"], 1),
              "electrical energy",
              [
                "A microphone turns sound into electrical signals.",
                "Match device to output.",
              ],
            ),
            q1(
              "pts5a-ch-12",
              "standard",
              "Why does a machine never use 100 percent of its energy usefully?",
              text(
                "some energy is always wasted, usually as heat from friction and warm parts",
                "friction and other losses turn some energy into heat",
              ),
              "Some energy is wasted as heat due to friction and losses",
              ["Give the reason for wasted energy.", "Explain inefficiency."],
            ),
            q1(
              "pts5a-ch-13",
              "standard",
              "Compare the energy changes in a candle and an electric bulb.",
              text(
                "a candle changes chemical energy into light and heat; a bulb changes electrical energy into light and heat",
                "candle: chemical to light and heat; bulb: electrical to light and heat",
              ),
              "Candle: chemical→light+heat; bulb: electrical→light+heat",
              ["Give input and output for each.", "Compare the two devices."],
            ),
            q1(
              "pts5a-ch-14",
              "standard",
              "When food is cooked on a fire, what two energy changes happen?",
              text(
                "chemical energy in the firewood becomes heat energy, which cooks the food",
                "firewood chemical energy becomes heat that cooks the food",
              ),
              "Chemical energy (firewood) → heat energy that cooks food",
              ["Identify the source and the output.", "Describe both stages."],
            ),
            q1(
              "pts5a-ch-15",
              "standard",
              "Study the table. Which device changes movement energy into electrical energy?",
              mcq(
                ["Light", "Sound", "Electrical energy", "Chemical energy"],
                2,
              ),
              "Electrical energy",
              [
                "A dynamo turns pedalling movement into electricity.",
                "Complete the pattern in the table.",
              ],
              table(
                ["Device", "Energy in", "Energy out"],
                [
                  ["Torch", "Chemical", "Light"],
                  ["Radio", "Electrical", "Sound"],
                  ["Bicycle dynamo", "Movement", "?"],
                  ["Solar cooker", "Light", "Heat"],
                ],
              ),
            ),
            bq({
              key: "pts5a-ch-16",
              difficulty: "standard",
              prompt:
                "Write the energy change for each: (a) solar panel, (b) electric kettle, (c) diesel generator.",
              answer: text(
                "solar panel: light to electrical; kettle: electrical to heat; generator: chemical (diesel) to electrical",
                "light-electrical; electrical-heat; chemical-electrical",
              ),
              finalAnswer:
                "Solar: light→electrical; kettle: electrical→heat; generator: chemical→electrical",
              steps: [
                [
                  "Solar panel change",
                  "Light energy becomes electrical energy.",
                  "M1",
                ],
                ["Kettle change", "Electrical becomes heat.", "A1"],
                [
                  "Generator change",
                  "Chemical (fuel) becomes electrical.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts5a-ch-17",
              "standard",
              "A hydroelectric dam uses water stored behind it. Where does that water's energy originally come from?",
              text(
                "from the sun — sunlight evaporates water that falls as rain high in the mountains",
                "the sun's heat evaporates water that later falls as rain",
              ),
              "From the sun — sunlight drives the water cycle",
              [
                "Think about how water gets uphill.",
                "Trace the original energy source.",
              ],
            ),
            q1(
              "pts5a-ch-18",
              "standard",
              "Which statement about energy is correct?",
              mcq(
                [
                  "Machines create energy from nothing",
                  "Energy changes form but is never created or destroyed",
                  "Energy is used up completely with no waste",
                  "Only electrical energy can change form",
                ],
                1,
              ),
              "Energy changes form but is never created or destroyed",
              [
                "Energy is conserved — it only changes form.",
                "Pick the correct statement.",
              ],
            ),
            q1(
              "pts5a-ch-19",
              "advanced",
              "Trace the full energy chain from the sun to a child kicking a ball: sun, grass, cow, milk, child, ball.",
              text(
                "sunlight → chemical energy in grass (photosynthesis) → chemical energy in milk → movement energy in muscles → movement energy of the ball",
                "sun to grass to milk to muscles to ball movement",
              ),
              "Sun → chemical (grass) → chemical (milk) → movement (muscles) → movement (ball)",
              [
                "Order the chain correctly from source to output.",
                "Trace all the energy changes.",
              ],
            ),
            q1(
              "pts5a-ch-20",
              "advanced",
              "A diesel generator powers lights in a school. Draw/write the energy chain and name the wasted energy.",
              text(
                "diesel chemical energy → generator → electrical energy → light energy in bulbs; wasted as heat and sound",
                "chemical to electrical to light; waste is heat",
              ),
              "Chemical → electrical → light; wasted as heat (and sound)",
              [
                "Write the chain in order.",
                "Identify the useful and wasted parts.",
              ],
            ),
            q1(
              "pts5a-ch-21",
              "advanced",
              "A solar panel powers a water pump that fills a tank. Explain each energy change in the system.",
              text(
                "light energy from the sun becomes electrical energy in the panel, which becomes movement energy in the pump that lifts water",
                "light to electrical to movement (pump)",
              ),
              "Light → electrical (panel) → movement (pump lifts water)",
              [
                "Name each stage with its device.",
                "Explain the whole system step by step.",
              ],
            ),
            q1(
              "pts5a-ch-22",
              "advanced",
              "If no energy is created or destroyed, why do we say machines 'use up' energy? Explain.",
              text(
                "because the energy is changed into forms we cannot use — mostly heat that spreads into the surroundings and cannot be collected",
                "useful energy becomes wasted heat that is lost to the surroundings",
              ),
              "Useful energy becomes wasted heat lost to the surroundings",
              [
                "Explain where the 'lost' energy goes.",
                "Reason about why waste matters.",
              ],
            ),
            q1(
              "pts5a-ch-23",
              "advanced",
              "Design an experiment idea to show that rubbing hands makes heat energy. What would you observe?",
              text(
                "rub hands together quickly for 30 seconds then feel them — they are warmer; or rub a piece of paper folded over a pencil and it may scorch/smoke",
                "rub hands fast and feel warmth; paper may smoke when rubbed",
              ),
              "Rub hands fast and feel warmth (or paper may smoke)",
              [
                "Give a simple observation that proves heat is made.",
                "Propose a testable experiment.",
              ],
            ),
            q1(
              "pts5a-ch-24",
              "advanced",
              "A friend says: 'If I leave a torch on all night, the battery's chemical energy turns into light energy — so nothing is wasted.' Is this true? Explain.",
              text(
                "partly true — light is produced but the battery also becomes warm, so some chemical energy is wasted as heat; also light energy is 'wasted' if nobody uses it",
                "not fully — heat is produced and unused light is wasted too",
              ),
              "Partly true — heat is wasted, and unused light is wasted too",
              [
                "Evaluate the claim carefully.",
                "Mention heat loss and unused output.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "machines-and-safe-energy-use",
      title: "Machines and Safe Energy Use",
      description:
        "Describe machines powered by muscle, electricity and fuel, and apply safety rules for using energy.",
      concepts: [
        makeConcept({
          slug: "machines-that-use-energy",
          title: "Machines that use energy",
          summary:
            "Identify machines powered by muscle, electricity and fuel and describe what energy they change.",
          lesson: {
            objectives: [
              "Define a machine as a device that helps do work",
              "Give examples of hand-powered, electric and fuel-powered machines",
              "Describe the energy change in common machines",
            ],
            explanation: [
              "A machine is a device that helps us do work — it makes work easier or faster. Machines need energy to work. Some use our muscle energy: a hand pump, a bicycle, a wheelbarrow or a hammer. Others use electrical energy: a fan, fridge, sewing machine or maize mill. Still others burn fuel: a car, tractor, generator or motorcycle.",
              "Each machine changes energy from one form into another. A hand pump changes muscle energy into movement that lifts water. An electric fan changes electrical energy into movement of air. A diesel generator changes chemical energy in diesel into electrical energy. A solar lamp changes stored sunlight into light.",
              "Machines save time and effort but they cannot work without energy. A hand pump works where there is no electricity, but it needs a person to pump. An electric pump is faster but needs electricity. A generator can make electricity anywhere but needs diesel fuel.",
              "Choosing a machine means matching its energy source to the job. On a farm, a tractor powered by diesel ploughs faster than a hand hoe but costs fuel. At home, a solar lamp gives light without electricity or fuel costs.",
            ],
            keyFacts: [
              {
                title: "Machine",
                statement: "A device that helps do work, like a pump or a fan.",
              },
              {
                title: "Muscle-powered",
                statement: "Hand pump, bicycle, wheelbarrow, hammer.",
              },
              {
                title: "Electric-powered",
                statement: "Fan, fridge, sewing machine, maize mill, TV.",
              },
              {
                title: "Fuel-powered",
                statement: "Car, tractor, generator, motorcycle, lorry.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to pump water from a well but there is no electricity. Suggest a machine and the energy it uses.",
              steps: [
                "No electricity means an electric pump will not work.",
                "A hand pump uses muscle energy — no fuel or electricity needed.",
              ],
              answer: "A hand pump, powered by muscle energy",
            },
            commonMistakes: [
              "Thinking all machines need electricity — hand tools use muscle energy",
              "Saying a machine 'uses' energy without saying what it changes into",
              "Forgetting that fuel-powered machines still need energy — they burn fuel",
            ],
            realLifeLink:
              "Kenyan homes use electric fans and fridges, farms use tractors and maize mills, and many people ride boda motorcycles or matatus that burn petrol.",
            diagrams: [machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Machine",
              statement: "A device that helps do work or makes work easier.",
            },
            {
              kind: "principle",
              title: "Energy source",
              statement:
                "Every machine needs an energy source: muscle, electricity or fuel.",
            },
            {
              kind: "principle",
              title: "Energy change",
              statement:
                "A machine changes input energy into useful work plus some waste heat.",
            },
          ],
          questions: [
            q1(
              "pts5a-mac-01",
              "foundation",
              "What is a machine?",
              mcq(
                [
                  "A device that helps do work",
                  "A type of fuel",
                  "A form of energy",
                  "A tool for measuring only",
                ],
                0,
              ),
              "A device that helps do work",
              [
                "Machines make work easier or faster.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5a-mac-02",
              "foundation",
              "Which machine is powered by muscle energy?",
              mcq(["Electric fan", "Hand pump", "Fridge", "Television"], 1),
              "Hand pump",
              [
                "A hand pump is worked by a person's arms.",
                "Spot the muscle-powered machine.",
              ],
            ),
            q1(
              "pts5a-mac-03",
              "foundation",
              "Which machine is powered by fuel?",
              mcq(["Solar lamp", "Bicycle", "Diesel generator", "Hand saw"], 2),
              "Diesel generator",
              [
                "A generator burns diesel to make electricity.",
                "Find the fuel-powered machine.",
              ],
            ),
            q1(
              "pts5a-mac-04",
              "foundation",
              "Which appliance runs on electrical energy?",
              mcq(["A drum", "A whistle", "A candle", "A refrigerator"], 3),
              "A refrigerator",
              [
                "A fridge is plugged into electricity.",
                "Spot the electric appliance.",
              ],
            ),
            q1(
              "pts5a-mac-05",
              "foundation",
              "A wheelbarrow is powered by —",
              mcq(["electricity", "muscle energy", "sunlight", "wind"], 1),
              "muscle energy",
              [
                "You push a wheelbarrow with your body.",
                "Match machine to energy source.",
              ],
            ),
            q1(
              "pts5a-mac-06",
              "foundation",
              "What does a maize mill do?",
              mcq(
                [
                  "Grinds maize into flour",
                  "Pumps water",
                  "Cools a room",
                  "Lights a room",
                ],
                0,
              ),
              "Grinds maize into flour",
              ["A mill grinds grain.", "Recall the machine's job."],
            ),
            q1(
              "pts5a-mac-07",
              "foundation",
              "A motorcycle (boda) is powered by —",
              mcq(["electricity only", "muscle only", "petrol", "sunlight"], 2),
              "petrol",
              ["Motorcycles burn petrol.", "Identify the fuel."],
            ),
            q1(
              "pts5a-mac-08",
              "foundation",
              "Study the table. Which machine uses muscle energy to lift water?",
              mcq(
                ["Solar lamp", "Electric fan", "Hand pump", "Diesel generator"],
                2,
              ),
              "Hand pump",
              [
                "Only the hand pump uses muscle energy.",
                "Read the energy column.",
              ],
              machineTable,
            ),
            q1(
              "pts5a-mac-09",
              "foundation",
              "Give two examples of machines powered by electricity found in a Kenyan home.",
              text(
                "electric fan and refrigerator (or TV, iron, kettle, blender)",
                "fan, fridge, TV, iron, kettle, blender",
              ),
              "Any two: fan, fridge, TV, iron, kettle, blender",
              ["Name any two electric appliances.", "Recall home machines."],
            ),
            q1(
              "pts5a-mac-10",
              "foundation",
              "Give two examples of machines powered by fuel.",
              text(
                "car and generator (or tractor, motorcycle, lorry, water pump)",
                "car, tractor, generator, motorcycle, lorry",
              ),
              "Any two: car, tractor, generator, motorcycle, lorry",
              [
                "Name any two fuel-powered machines.",
                "Recall machines that burn fuel.",
              ],
            ),
            q1(
              "pts5a-mac-11",
              "standard",
              "Describe the energy change in an electric fan.",
              text(
                "electrical energy is changed into movement energy of the air (plus some heat)",
                "electrical to movement",
              ),
              "Electrical energy → movement energy of air",
              ["Name input and output energy.", "Describe the change."],
            ),
            q1(
              "pts5a-mac-12",
              "standard",
              "Why do machines make work easier?",
              text(
                "they change the direction, speed or amount of force so less effort is needed",
                "they help us apply force more effectively",
              ),
              "They change force so less effort is needed",
              ["Explain how machines help.", "Give the main reason."],
            ),
            q1(
              "pts5a-mac-13",
              "standard",
              "A hand pump lifts water from a well. What energy change happens?",
              text(
                "muscle energy from the person becomes movement energy that lifts the water",
                "muscle energy to movement energy",
              ),
              "Muscle energy → movement energy of water",
              ["Identify where the energy comes from.", "Describe the change."],
            ),
            q1(
              "pts5a-mac-14",
              "standard",
              "Compare a hand pump and an electric pump for drawing water. Give one advantage of each.",
              text(
                "hand pump needs no electricity or fuel but is slow and tiring; electric pump is fast and easy but needs electricity",
                "hand pump works without power; electric pump is faster",
              ),
              "Hand pump: no power needed but tiring; electric pump: fast but needs electricity",
              ["Give one advantage of each pump.", "Compare the two machines."],
            ),
            q1(
              "pts5a-mac-15",
              "standard",
              "Why do we use machines instead of doing all work by hand?",
              text(
                "machines save time, effort and energy — work gets done faster and with less strain",
                "they make work faster and easier",
              ),
              "Machines save time and effort",
              ["Give the main benefit.", "Explain why machines exist."],
            ),
            q1(
              "pts5a-mac-16",
              "standard",
              "A solar lamp stores sunlight in a battery and gives light at night. Describe its energy changes.",
              text(
                "light energy from the sun is stored as chemical energy in the battery, then changed back to light energy at night",
                "sunlight to chemical (battery) to light",
              ),
              "Sunlight → chemical (battery) → light",
              ["Name both energy changes.", "Trace the chain."],
            ),
            bq({
              key: "pts5a-mac-17",
              difficulty: "standard",
              prompt:
                "Match each machine to its energy source: fan, tractor, hand saw, solar lamp.",
              answer: text(
                "fan-electrical, tractor-fuel, hand saw-muscle, solar lamp-sunlight",
                "electricity, fuel, muscle, sunlight in that order",
              ),
              finalAnswer:
                "Fan-electricity, tractor-fuel, hand saw-muscle, solar lamp-sunlight",
              steps: [
                [
                  "Identify fan and tractor sources",
                  "Fan uses electricity; tractor burns fuel.",
                  "M1",
                ],
                [
                  "Identify saw and lamp sources",
                  "Saw uses muscle; lamp stores sunlight.",
                  "A1",
                ],
              ],
              notes: ["Award 1 mark if at least three matches are correct."],
            }),
            bq({
              key: "pts5a-mac-18",
              difficulty: "standard",
              prompt:
                "A school maize mill is connected to electricity. Describe the energy changes from the socket to the flour.",
              answer: text(
                "electrical energy from the socket becomes movement energy in the motor, which becomes movement/grinding energy that turns maize into flour",
                "electrical to movement that grinds maize into flour",
              ),
              finalAnswer:
                "Electrical energy → movement energy that grinds maize into flour",
              steps: [
                [
                  "Identify input energy",
                  "Electrical energy from the socket.",
                  "M1",
                ],
                [
                  "Identify output and waste",
                  "Movement/grinding energy plus heat; flour is produced.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts5a-mac-19",
              "standard",
              "Which machine converts electrical energy into movement?",
              mcq(["A torch", "A fan", "A candle", "A radio only"], 1),
              "A fan",
              ["The fan's blades move air.", "Match output to movement."],
            ),
            q1(
              "pts5a-mac-20",
              "foundation",
              "A torch uses chemical energy stored in batteries. What useful energy does it produce?",
              mcq(["Sound", "Heat only", "Light", "Movement"], 2),
              "Light",
              [
                "A torch produces light (and a little heat).",
                "Identify the useful output.",
              ],
            ),
            q1(
              "pts5a-mac-21",
              "advanced",
              "A diesel generator in a rural school powers lights and a water pump. Write the full energy chain and identify one wasted energy form.",
              text(
                "diesel chemical energy → generator → electrical energy → light and movement (pump); wasted as heat and sound",
                "chemical to electrical to light and movement; waste is heat",
              ),
              "Chemical → electrical → light/movement; wasted as heat",
              [
                "Write the chain in correct order.",
                "Name a wasted energy form.",
              ],
            ),
            q1(
              "pts5a-mac-22",
              "advanced",
              "A farmer must choose between a hand hoe and a tractor for clearing a large field. Discuss two factors that decide the choice.",
              text(
                "field size — tractor is faster for large areas; cost — tractor needs fuel and maintenance while hoe needs only muscle energy",
                "size of work and cost/energy needed",
              ),
              "Work size and cost/energy needed decide the choice",
              [
                "Give two real deciding factors.",
                "Weigh the options like a farmer would.",
              ],
            ),
            q1(
              "pts5a-mac-23",
              "advanced",
              "Machines save effort but 'waste' energy as heat. Explain why this is still a good deal for people.",
              text(
                "the useful energy output is far greater than what we could do by hand; the small heat loss is worth the saved time and effort",
                "machines do much more useful work than the heat lost is worth",
              ),
              "Machines do far more useful work than the heat lost",
              [
                "Weigh useful output against waste.",
                "Give a reasoned judgement.",
              ],
            ),
            q1(
              "pts5a-mac-24",
              "advanced",
              "Design a simple machine idea that could help a family fetch water without electricity or fuel. Explain the energy it would use.",
              text(
                "e.g. a pulley system or a treadle pump powered by muscle energy — a person pushes pedals to lift water",
                "muscle-powered pulley or treadle pump",
              ),
              "e.g. a muscle-powered treadle pump or pulley system",
              ["Propose a workable machine.", "State its energy source."],
            ),
          ],
        }),
        makeConcept({
          slug: "using-energy-safely",
          title: "Using energy safely",
          summary:
            "Apply safety rules for electricity, fire and fuels, and describe ways to conserve energy.",
          lesson: {
            objectives: [
              "State safety rules for using electricity",
              "Explain dangers of fire, fuels and wet appliances",
              "Describe ways to conserve energy at home",
            ],
            explanation: [
              "Electricity is very useful but dangerous. Never touch sockets or switches with wet hands, never put fingers or objects into sockets, and keep electrical appliances away from water. If you see a damaged or bare wire, do not touch it — tell an adult immediately. Switch off appliances before cleaning them and unplug them when not in use.",
              "If there is an electric fire or someone is shocked, the first step is to cut the electricity at the mains — never use water on an electrical fire because water conducts electricity and can cause a worse shock. Use a fire extinguisher, sand or a dry cloth for small fires, or call for help.",
              "Fire and fuels need care too. Never leave a fire, candle or charcoal stove unattended. Keep paraffin and other fuels away from heat, flames and children, and store them in a safe place. Biogas and solar cookers are safer and cleaner alternatives to open fires.",
              "We should also conserve energy — use less of it wisely. Switch off lights and appliances when leaving a room, use solar lamps instead of kerosene, choose energy-saving bulbs, and use firewood and charcoal sparingly. Conserving energy saves money, protects forests and reduces pollution.",
            ],
            keyFacts: [
              {
                title: "Electricity rule",
                statement:
                  "Never touch sockets with wet hands or put objects into them.",
              },
              {
                title: "Damaged wires",
                statement: "Keep away and tell an adult at once.",
              },
              {
                title: "Electric fire",
                statement: "Cut the power first; never use water.",
              },
              {
                title: "Conservation",
                statement:
                  "Use less energy wisely — switch off, use solar, save fuel.",
              },
            ],
            workedExample: {
              problem:
                "A classmate wants to unplug a kettle that has just boiled. What safety advice do you give?",
              steps: [
                "The kettle is hot and may still use electricity.",
                "Switch it off at the switch first, then unplug after it cools.",
              ],
              answer:
                "Switch it off first, then unplug when cool — never touch wet or hot parts",
            },
            commonMistakes: [
              "Using water on an electrical fire — water conducts electricity",
              "Touching appliances or switches with wet hands",
              "Leaving candles or charcoal stoves unattended",
              "Thinking conservation means not using energy at all — it means using it wisely",
            ],
            realLifeLink:
              "Kenyan homes and schools practise electricity safety rules, and many families now save money by switching from kerosene lamps to solar lamps.",
            diagrams: [safetyTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Respect electricity",
              statement:
                "Keep appliances dry, sockets untouched by fingers, and damaged wires reported.",
            },
            {
              kind: "principle",
              title: "Cut power first",
              statement:
                "For electric shocks or fires, switch off the mains before doing anything else.",
            },
            {
              kind: "principle",
              title: "Conserve energy",
              statement:
                "Use energy wisely — switch off unused devices and choose clean sources.",
            },
          ],
          questions: [
            q1(
              "pts5a-saf-01",
              "foundation",
              "What should you do if you see a damaged electric cable with bare wires?",
              mcq(
                [
                  "Touch it carefully",
                  "Keep away and tell an adult",
                  "Fix it with wet hands",
                  "Stand on it",
                ],
                1,
              ),
              "Keep away and tell an adult",
              [
                "Damaged wires can give a dangerous shock.",
                "Pick the safe action.",
              ],
            ),
            q1(
              "pts5a-saf-02",
              "foundation",
              "Why is electricity dangerous?",
              mcq(
                [
                  "It can give shocks and burns",
                  "It is too expensive",
                  "It makes noise",
                  "It is always hot",
                ],
                0,
              ),
              "It can give shocks and burns",
              [
                "Electricity can shock and burn the body.",
                "Recall why we respect it.",
              ],
            ),
            q1(
              "pts5a-saf-03",
              "foundation",
              "Should you ever put your finger into a socket?",
              mcq(
                [
                  "Yes, quickly",
                  "No, never",
                  "Only if you are careful",
                  "Only at night",
                ],
                1,
              ),
              "No, never",
              ["Sockets carry live electricity.", "Give the correct answer."],
            ),
            q1(
              "pts5a-saf-04",
              "foundation",
              "Is it safe to touch an electric switch with wet hands?",
              mcq(
                [
                  "Yes, if you are quick",
                  "No, water conducts electricity",
                  "Yes, if the switch is off",
                  "Only in the morning",
                ],
                1,
              ),
              "No, water conducts electricity",
              [
                "Wet hands carry electricity to the body.",
                "Choose the safe answer.",
              ],
            ),
            q1(
              "pts5a-saf-05",
              "foundation",
              "Why should electrical appliances be kept away from water?",
              mcq(
                [
                  "Water makes them run faster",
                  "Water can cause a short circuit and electric shock",
                  "Water cleans them",
                  "Water makes them quieter",
                ],
                1,
              ),
              "Water can cause a short circuit and electric shock",
              [
                "Water conducts electricity — danger of shock.",
                "Explain the risk.",
              ],
            ),
            q1(
              "pts5a-saf-06",
              "foundation",
              "Before cleaning an electric appliance, you should first —",
              mcq(
                [
                  "wet your hands",
                  "switch it off and unplug it",
                  "shake it",
                  "turn it up",
                ],
                1,
              ),
              "switch it off and unplug it",
              ["Always disconnect before cleaning.", "Recall the safety step."],
            ),
            q1(
              "pts5a-saf-07",
              "foundation",
              "Why is it dangerous to leave a candle or charcoal stove unattended?",
              mcq(
                [
                  "It wastes energy only",
                  "It could start a fire",
                  "It makes the room cold",
                  "It uses too much fuel",
                ],
                1,
              ),
              "It could start a fire",
              [
                "Unattended flames can spread and cause fires.",
                "Identify the danger.",
              ],
            ),
            q1(
              "pts5a-saf-08",
              "foundation",
              "Where should paraffin and other fuels be stored?",
              mcq(
                [
                  "Near the kitchen fire",
                  "In a safe place away from heat and children",
                  "Under the bed",
                  "In the sunlight",
                ],
                1,
              ),
              "In a safe place away from heat and children",
              [
                "Fuels are flammable and must be stored safely.",
                "Choose the safe storage.",
              ],
            ),
            q1(
              "pts5a-saf-09",
              "foundation",
              "What does 'conserving energy' mean?",
              mcq(
                [
                  "Using no energy at all",
                  "Using energy wisely and avoiding waste",
                  "Making more energy",
                  "Buying more fuel",
                ],
                1,
              ),
              "Using energy wisely and avoiding waste",
              [
                "Conservation means using less wisely, not stopping use.",
                "Recall the meaning.",
              ],
            ),
            q1(
              "pts5a-saf-10",
              "foundation",
              "Which is a safe way to save electricity at home?",
              mcq(
                [
                  "Leave all lights on",
                  "Switch off lights when leaving a room",
                  "Open the fridge door often",
                  "Use more heaters",
                ],
                1,
              ),
              "Switch off lights when leaving a room",
              [
                "Switching off unused devices saves energy.",
                "Pick the saving habit.",
              ],
            ),
            q1(
              "pts5a-saf-11",
              "standard",
              "State three rules for using electricity safely at home.",
              text(
                "keep appliances dry; do not touch sockets with wet hands or put objects in; switch off and unplug before cleaning",
                "keep dry, no wet hands, no objects in sockets, switch off before cleaning",
              ),
              "Keep appliances dry; no wet hands/objects in sockets; switch off before cleaning",
              ["Name any three correct rules.", "Recall the safety rules."],
            ),
            q1(
              "pts5a-saf-12",
              "standard",
              "A socket has caught fire. What is the FIRST thing you should do?",
              mcq(
                [
                  "Pour water on it",
                  "Switch off the electricity at the mains",
                  "Throw sand from far away first",
                  "Blow on it",
                ],
                1,
              ),
              "Switch off the electricity at the mains",
              [
                "Cut the power first — water conducts electricity.",
                "Identify the first step.",
              ],
            ),
            q1(
              "pts5a-saf-13",
              "standard",
              "Why must water NEVER be used on an electrical fire?",
              mcq(
                [
                  "Water makes fire bigger always",
                  "Water conducts electricity and can cause shock",
                  "Water puts out all fires",
                  "Water is too heavy",
                ],
                1,
              ),
              "Water conducts electricity and can cause shock",
              [
                "Water carries the electric current — risk of shock.",
                "Explain the danger.",
              ],
            ),
            q1(
              "pts5a-saf-14",
              "standard",
              "Study the table. What is the safe action for a damaged or wet electric cable?",
              mcq(
                [
                  "Touch it gently",
                  "Keep away and tell an adult",
                  "Wrap it in cloth and touch",
                  "Step on it",
                ],
                1,
              ),
              "Keep away and tell an adult",
              [
                "Damaged/wet cables are live dangers — report them.",
                "Read the table.",
              ],
              safetyTable,
            ),
            q1(
              "pts5a-saf-15",
              "foundation",
              "Give two ways a family can conserve electricity at home.",
              text(
                "switch off lights and appliances when not in use; use energy-saving bulbs or solar lamps",
                "switch off unused devices; use solar or energy-saving bulbs",
              ),
              "Switch off unused devices; use solar or energy-saving bulbs",
              ["Give any two correct ways.", "Recall conservation methods."],
            ),
            q1(
              "pts5a-saf-16",
              "standard",
              "Give two ways to save firewood and charcoal.",
              text(
                "use biogas or solar cookers; use efficient stoves (jiko improve) and cook only what is needed",
                "use biogas/solar and efficient stoves; avoid waste",
              ),
              "Use biogas/solar cookers and efficient stoves; avoid waste",
              ["Give any two correct ways.", "Recall fuel-saving methods."],
            ),
            bq({
              key: "pts5a-saf-17",
              difficulty: "standard",
              prompt:
                "Explain what you would do if someone touched a live wire and could not let go.",
              answer: text(
                "do not touch them directly; switch off the mains power first, then call for help or use a dry wooden stick to push them away",
                "cut the power at the mains first, then help; never touch with bare hands",
              ),
              finalAnswer:
                "Switch off the mains first, then help — never touch with bare hands",
              steps: [
                ["Identify first step", "Cut electricity at the mains.", "M1"],
                [
                  "Describe how to help",
                  "Use a dry non-conductor or call for help; never bare hands.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for cutting power first and 1 mark for a safe rescue method.",
              ],
            }),
            bq({
              key: "pts5a-saf-18",
              difficulty: "standard",
              prompt:
                "A family spends a lot on kerosene for lamps and charcoal for cooking. Suggest two changes that would save money and be safer or cleaner.",
              answer: text(
                "use solar lamps instead of kerosene; use biogas, solar cooker or efficient stove instead of charcoal",
                "solar lamps for light; biogas or solar cooker for cooking",
              ),
              finalAnswer:
                "Solar lamps for lighting; biogas or solar cooker for cooking",
              steps: [
                [
                  "Suggest a lighting change",
                  "Solar lamps replace kerosene.",
                  "M1",
                ],
                [
                  "Suggest a cooking change",
                  "Biogas, solar or efficient stove replaces charcoal.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts5a-saf-19",
              "foundation",
              "Which of these habits wastes the most energy?",
              mcq(
                [
                  "Using a solar lamp",
                  "Leaving the TV and lights on all day even when nobody watches",
                  "Opening windows for fresh air",
                  "Walking to school",
                ],
                1,
              ),
              "Leaving the TV and lights on all day",
              ["Unused devices waste energy.", "Spot the wasteful habit."],
            ),
            q1(
              "pts5a-saf-20",
              "standard",
              "Why is a solar cooker safer than an open fire for cooking?",
              text(
                "it uses sunlight only — no flames, smoke or risk of fire spreading",
                "no fire or smoke, so no fire risk",
              ),
              "No flames or smoke, so no fire risk",
              [
                "Compare safety of the two cooking methods.",
                "Give the safety reason.",
              ],
            ),
            q1(
              "pts5a-saf-21",
              "foundation",
              "What should you do before touching a plug or switch?",
              mcq(
                [
                  "Wet your hands",
                  "Make sure your hands are dry",
                  "Turn on all appliances",
                  "Close your eyes",
                ],
                1,
              ),
              "Make sure your hands are dry",
              [
                "Dry hands are safe; wet hands conduct electricity.",
                "Recall the rule.",
              ],
            ),
            q1(
              "pts5a-saf-22",
              "advanced",
              "A classmate insists: 'I always dry my hands before touching switches, so electricity is completely safe for me.' Evaluate this claim.",
              text(
                "dry hands help but are not enough — sockets, damaged wires, overloaded plugs and faulty appliances can still be dangerous; all safety rules must be followed",
                "dry hands help but other dangers remain — damaged wires, sockets, overload",
              ),
              "Dry hands help but other dangers remain",
              [
                "Evaluate rather than agree fully.",
                "List other electricity dangers.",
              ],
            ),
            q1(
              "pts5a-saf-23",
              "advanced",
              "A small electrical fire starts on a socket while you are home alone. Write the correct steps to deal with it.",
              text(
                "switch off the mains power, do not use water, use a fire extinguisher or sand/dry cloth for a small fire, and call for help or an adult",
                "cut power first, never water, use extinguisher/sand, call for help",
              ),
              "Cut mains power, never use water, extinguish safely, call for help",
              [
                "Order the steps correctly — power first.",
                "Include what NOT to do.",
              ],
            ),
            q1(
              "pts5a-saf-24",
              "advanced",
              "A family burns charcoal indoors every day for cooking. Discuss two health and safety risks and two cleaner alternatives.",
              text(
                "risks: indoor smoke causes breathing problems; fire risk and burns; alternatives: biogas, solar cooker, efficient jiko or LPG",
                "smoke harms lungs and fire risk; use biogas, solar or LPG",
              ),
              "Smoke harms health and fire risk; use biogas, solar or LPG",
              ["Give two correct risks.", "Give two clean alternatives."],
            ),
          ],
        }),
      ],
    },
  ],
};
