import { bq, flow, makeConcept, mcq, num, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 6 Pre-Technical Studies (Upper Primary) — expansion strand C.
 * New strand: Technology Systems and Innovation — water supply and
 * sanitation systems, renewable energy systems design, technical
 * documents and entrepreneurship in technology.
 * Question keys are prefixed "pts6c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const waterSystemTable = table(
  ["Part of a water system", "What it does"],
  [
    ["Water source", "Where water is collected — river, dam, borehole, well or rain"],
    ["Storage tank", "Stores water so supply is steady even when the source runs low"],
    ["Pump", "Moves water uphill or through pipes when gravity alone is not enough"],
    ["Pipes", "Carry water from the source and tank to taps and fittings"],
    ["Tap / valve", "Controls when water flows and how much comes out"],
    ["Drain / sewer", "Carries used water and waste away from the building"],
    ["Septic tank", "Holds waste for homes not connected to a sewer"],
  ],
  "Parts of a water supply and sanitation system",
);

const waterTreatmentFlow = flow(
  "Making water safe to drink",
  [
    ["Collect", "Water is gathered from a river, dam, borehole or well."],
    ["Settle and filter", "Mud and large particles are removed."],
    ["Disinfect", "Chlorine or boiling kills germs."],
    ["Store and deliver", "Clean water is stored in tanks and piped to taps."],
  ],
  { caption: "Water must be treated before it is safe to drink." },
);

const sanitationTable = table(
  ["Sanitation method", "How it works", "Where it is used"],
  [
    ["Sewer system", "Pipes carry waste to a treatment plant", "Towns and cities"],
    ["Septic tank", "Underground tank where waste settles and breaks down", "Homes away from sewers"],
    ["Pit latrine", "A deep pit stores waste safely away from water sources", "Rural homes and schools"],
    ["Composting toilet", "Waste is mixed with soil and breaks down into manure", "Gardens and eco-toilets"],
  ],
  "Sanitation systems",
);

const solarSystemFlow = flow(
  "How a solar home system works",
  [
    ["Solar panel", "Turns sunlight into electricity (DC)."],
    ["Charge controller", "Controls charging so the battery is not damaged."],
    ["Battery", "Stores electricity for use at night or on cloudy days."],
    ["Inverter", "Changes stored DC into AC for normal appliances."],
    ["Lights and appliances", "Run on the electricity produced."],
  ],
  { caption: "Each part has a job — the system fails if one part is missing." },
);

const biogasFlow = flow(
  "How a biogas digester works",
  [
    ["Feed", "Cow dung or plant waste is mixed with water and put into the digester."],
    ["Digest", "Germs break the waste down without air and produce gas."],
    ["Store", "The gas collects in the dome or bag of the digester."],
    ["Use", "Gas flows through a pipe to a stove for cooking."],
  ],
  { caption: "Biogas is a renewable fuel made from farm waste." },
);

const renewableDesignTable = table(
  ["Need", "Good renewable choice", "Why"],
  [
    ["Lighting and phone charging in a home", "Solar panel with battery and inverter", "Works where there is no grid connection"],
    ["Cooking fuel for a farm", "Biogas digester using cow dung", "Uses waste that would otherwise pollute"],
    ["Small power for a school borehole pump", "Solar or small hydro scheme", "Renewable and low running cost"],
    ["Backup when the grid fails", "Solar with battery or small generator", "Keeps essential appliances running"],
  ],
  "Choosing a renewable system for a need",
);

const documentTable = table(
  ["Document part", "What it tells the reader"],
  [
    ["Title and purpose", "What the product or task is about"],
    ["Materials / parts list", "Everything needed to make or repair it"],
    ["Step-by-step instructions", "The order in which to do the work"],
    ["Warning symbols and notes", "Dangers and safety precautions"],
    ["Diagrams and labels", "Pictures with names of parts"],
    ["Maintenance schedule", "When and how to service or check the product"],
  ],
  "Common parts of a technical document",
);

const symbolTable = table(
  ["Symbol / sign", "Meaning"],
  [
    ["Triangle with exclamation mark", "Warning — possible danger"],
    ["Circle with slash", "Forbidden — do not do this"],
    ["Green cross or first-aid sign", "First aid available"],
    ["Flame", "Flammable — keep away from fire"],
    ["Lightning bolt", "Electrical hazard — high voltage"],
    ["Skull and crossbones", "Poisonous or very dangerous substance"],
  ],
  "Common safety symbols",
);

const businessTable = table(
  ["Step in a technology business", "What the entrepreneur does"],
  [
    ["Identify a need", "Find a problem people will pay to solve"],
    ["Design a product", "Plan what to make using available materials"],
    ["Prototype", "Build a first working sample to test"],
    ["Cost it", "Add up materials, tools and labour to find the price"],
    ["Make and check quality", "Produce items that meet the design"],
    ["Market and sell", "Tell customers and record every sale"],
    ["Keep records", "Write down money in and money out"],
  ],
  "Steps in starting a small technology business",
);

const enterpriseTable = table(
  ["Idea", "Main materials", "Skill needed"],
  [
    ["Moulded soap or detergents", "Fats, alkali, colours, moulds", "Mixing and moulding"],
    ["Fuel briquettes", "Sawdust, charcoal dust, binder", "Pressing and drying"],
    ["Recycled paper products", "Waste paper, water, moulds", "Pulping and pressing"],
    ["Woven baskets and mats", "Sisal, reeds, dyes", "Weaving"],
    ["Metal works (gates, shelves)", "Sheet metal, angle iron, paint", "Measuring, cutting, welding"],
    ["Poultry and rabbit farming supplies", "Wire, timber, feeders", "Construction and animal care"],
  ],
  "Small technology enterprises a young person could start",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Water and Renewable Energy Systems                    */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies6ExpandC: StrandSeed = {
  slug: "technology-systems-and-innovation",
  title: "Technology Systems and Innovation",
  subStrands: [
    {
      slug: "water-and-renewable-energy-systems",
      title: "Water and Renewable Energy Systems",
      description:
        "Design water supply and sanitation systems, and choose renewable energy systems for homes and schools.",
      concepts: [
        makeConcept({
          slug: "water-supply-and-sanitation",
          title: "Water supply and sanitation",
          summary:
            "Describe how water is sourced, stored, distributed and treated, and how waste is disposed of safely.",
          lesson: {
            objectives: [
              "Name sources of water and parts of a water supply system",
              "Explain how water is made safe to drink",
              "Compare sanitation systems such as sewers, septic tanks and pit latrines",
            ],
            explanation: [
              "A water supply system collects water from a source — a river, dam, borehole, well or rainwater — stores it in a tank, and pipes it through taps and valves to where it is used. A pump is needed when water must be lifted uphill or pushed through long pipes.",
              "Water from natural sources is not safe to drink until it is treated. Treatment includes letting mud settle, filtering out particles, and disinfecting with chlorine or boiling to kill germs. Storage tanks must be covered so dirt and insects stay out.",
              "Used water and human waste are handled by sanitation systems. In towns, sewers carry waste through pipes to a treatment plant. Homes away from sewers use septic tanks, where waste settles and breaks down underground. Pit latrines store waste deep in the ground and must be sited away from water sources to avoid contamination. Composting toilets turn waste into manure for gardens.",
              "Conserving water matters: fix leaking taps, turn taps off tightly, collect rainwater, and never throw waste or chemicals near water sources. Safe water and sanitation prevent waterborne diseases such as cholera and typhoid.",
            ],
            keyFacts: [
              {
                title: "Water sources",
                statement:
                  "Rivers, dams, boreholes, wells and rainwater are common sources.",
              },
              {
                title: "Treatment",
                statement:
                  "Settle, filter and disinfect — chlorine or boiling kills germs.",
              },
              {
                title: "Storage",
                statement:
                  "Tanks store water and must be covered against dirt and insects.",
              },
              {
                title: "Sanitation",
                statement:
                  "Sewers, septic tanks, pit latrines and composting toilets dispose of waste safely.",
              },
            ],
            workedExample: {
              problem:
                "A school in a dry area has a borehole but no piped water in classrooms. Suggest a system to get water to the classrooms.",
              steps: [
                "Pump or lift water from the borehole into a storage tank.",
                "Pipe water from the tank through taps to each classroom.",
              ],
              answer: "Borehole → pump → storage tank → pipes → taps",
            },
            commonMistakes: [
              "Drinking untreated water straight from a river or borehole",
              "Siting a pit latrine too close to a well — it contaminates the water",
              "Leaving storage tanks uncovered, letting dirt and mosquitoes in",
            ],
            realLifeLink:
              "In many Kenyan homes, water is fetched from boreholes or tanks and carried to the house, while towns receive piped water from dams and treatment works.",
            diagrams: [waterSystemTable, waterTreatmentFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Water supply system",
              statement:
                "The combination of source, storage, pumps, pipes and taps that delivers water to users.",
            },
            {
              kind: "principle",
              title: "Treatment before drinking",
              statement:
                "Water must be settled, filtered and disinfected before it is safe to drink.",
            },
            {
              kind: "principle",
              title: "Keep waste away from water",
              statement:
                "Sanitation must be sited away from water sources to prevent contamination.",
            },
          ],
          questions: [
            q1(
              "pts6c-ws-01",
              "foundation",
              "Which of these is a source of water for a community?",
              mcq(
                ["A borehole", "A furniture workshop", "A school desk", "A bicycle shed"],
                0,
              ),
              "A borehole",
              [
                "Boreholes, rivers, dams and wells are water sources.",
                "Identify the water source.",
              ],
            ),
            q1(
              "pts6c-ws-02",
              "foundation",
              "A tank that stores water so supply is steady is called a —",
              mcq(["boiler", "storage tank", "generator", "septic tank"], 1),
              "storage tank",
              [
                "Storage tanks hold water for later use.",
                "Match part to function.",
              ],
            ),
            q1(
              "pts6c-ws-03",
              "foundation",
              "What is the job of a pump in a water supply system?",
              mcq(
                [
                  "To clean the water",
                  "To move water uphill or through pipes",
                  "To store waste",
                  "To measure rainfall",
                ],
                1,
              ),
              "To move water uphill or through pipes",
              [
                "Pumps lift or push water where gravity is not enough.",
                "Recall the pump's job.",
              ],
              waterSystemTable,
            ),
            q1(
              "pts6c-ws-04",
              "foundation",
              "Water from a river must be treated before drinking because it may contain —",
              mcq(["germs and dirt", "extra minerals only", "plastic bottles", "fish eggs"], 0),
              "germs and dirt",
              [
                "Untreated water can carry germs that cause disease.",
                "Recall why treatment is needed.",
              ],
            ),
            q1(
              "pts6c-ws-05",
              "foundation",
              "Boiling water kills —",
              mcq(["fish", "germs", "dirt particles", "plastic"], 1),
              "germs",
              [
                "Boiling disinfects water by killing germs.",
                "Recall the purpose of boiling.",
              ],
            ),
            q1(
              "pts6c-ws-06",
              "standard",
              "A covered storage tank is important because covering —",
              mcq(
                [
                  "keeps the water warm",
                  "keeps out dirt, insects and animals",
                  "makes the water taste sweet",
                  "stops the tank rusting",
                ],
                1,
              ),
              "keeps out dirt, insects and animals",
              [
                "Covers stop contamination of stored water.",
                "Reason about tank hygiene.",
              ],
            ),
            q1(
              "pts6c-ws-07",
              "foundation",
              "Waste from homes in towns is usually carried away by —",
              mcq(["sewers", "rainwater tanks", "solar panels", "boreholes"], 0),
              "sewers",
              [
                "Sewers pipe waste to treatment plants in towns.",
                "Match system to setting.",
              ],
              sanitationTable,
            ),
            q1(
              "pts6c-ws-08",
              "foundation",
              "A septic tank is used in homes that are —",
              mcq(
                ["connected to a sewer",
                  "not connected to a sewer",
                  "inside a city centre",
                  "near a water treatment plant"],
                1,
              ),
              "not connected to a sewer",
              [
                "Septic tanks serve homes away from sewers.",
                "Recall where septic tanks are used.",
              ],
              sanitationTable,
            ),
            q1(
              "pts6c-ws-09",
              "standard",
              "In a pit latrine, waste is stored —",
              mcq(
                ["in a plastic bag",
                  "deep in a pit in the ground",
                  "in a metal drum above ground",
                  "in the river"],
                1,
              ),
              "deep in a pit in the ground",
              [
                "A pit latrine stores waste underground.",
                "Describe the latrine design.",
              ],
              sanitationTable,
            ),
            q1(
              "pts6c-ws-10",
              "standard",
              "Which disease can spread when water is contaminated with human waste?",
              mcq(["malaria", "cholera", "ringworm", "rickets"], 1),
              "cholera",
              [
                "Cholera is a waterborne disease from contaminated water.",
                "Link sanitation to disease.",
              ],
            ),
            q1(
              "pts6c-ws-11",
              "standard",
              "Put these stages of water treatment in the correct order: disinfect, collect, filter, store.",
              mcq(
                [
                  "collect → disinfect → filter → store",
                  "collect → filter → disinfect → store",
                  "filter → collect → store → disinfect",
                  "store → collect → filter → disinfect",
                ],
                1,
              ),
              "collect → filter → disinfect → store",
              [
                "Water is collected, filtered, disinfected, then stored.",
                "Follow the treatment flow.",
              ],
              waterTreatmentFlow,
            ),
            q1(
              "pts6c-ws-12",
              "advanced",
              "Why is a pit latrine sited away from wells and rivers?",
              text(
                "so waste cannot seep into the water source and contaminate it",
                "to prevent waste contaminating the water people drink",
              ),
              "So waste cannot contaminate the water source",
              [
                "Waste near water spreads germs into drinking water.",
                "Reason about siting of sanitation.",
              ],
            ),
            q1(
              "pts6c-ws-13",
              "standard",
              "State two ways a household can conserve water.",
              text(
                "fix leaking taps; turn taps off tightly; collect rainwater; use water economically",
                "repair leaks and reuse or collect water",
              ),
              "Fixing leaks and collecting rainwater (any two)",
              [
                "Conservation reduces waste and keeps supplies lasting.",
                "Give any two correct methods.",
              ],
            ),
            q1(
              "pts6c-ws-14",
              "advanced",
              "Explain the difference between a septic tank and a pit latrine.",
              text(
                "a septic tank is an underground tank where waste settles and breaks down for homes without sewers; a pit latrine is a deep pit storing waste with a toilet slab above",
                "septic tank holds waste in a tank; latrine stores it in a deep pit",
              ),
              "Septic tank holds waste in a tank; pit latrine stores it in a deep pit",
              [
                "Compare structure and function of the two systems.",
                "Contrast the two sanitation methods.",
              ],
              sanitationTable,
            ),
            q1(
              "pts6c-ws-15",
              "standard",
              "A school fetches water from a river each morning. Give two reasons why the water should be treated before students drink it.",
              text(
                "it may contain germs that cause disease; it may contain dirt, chemicals or animal waste",
                "to kill germs and remove dirt or pollutants",
              ),
              "To kill germs and remove dirt or pollutants",
              [
                "River water carries germs and contaminants.",
                "Give two valid reasons.",
              ],
            ),
            q1(
              "pts6c-ws-16",
              "advanced",
              "A village has no piped water. Compare two ways the community could get safe water and suggest which is more sustainable.",
              text(
                "a borehole with a pump and storage tank gives clean water daily but needs maintenance and power; rainwater harvesting is cheap but depends on rainfall — a borehole plus tanks is more reliable where groundwater exists",
                "borehole plus tank is reliable but needs upkeep; rainwater depends on rain",
              ),
              "Borehole with pump and tank, or rainwater harvesting — compare reliability and cost",
              [
                "Weigh cost, reliability and maintenance of each option.",
                "Evaluate both options.",
              ],
            ),
            q1(
              "pts6c-ws-17",
              "standard",
              "Why must water storage tanks be cleaned regularly?",
              text(
                "to remove dirt, algae and germs that could grow inside and contaminate the water",
                "to stop germs and dirt building up in the stored water",
              ),
              "To remove germs, dirt and algae that contaminate stored water",
              [
                "Stagnant tanks breed contaminants.",
                "Link cleaning to water quality.",
              ],
            ),
            bq({
              key: "pts6c-ws-18",
              difficulty: "advanced",
              prompt:
                "Design a simple water supply plan for a rural school: name the source, the storage, how water reaches classrooms, and how waste will be handled.",
              answer: text(
                "borehole or dam source; covered storage tank; pump and pipes to taps; septic tank or pit latrine away from water",
                "any complete plan covering source, storage, distribution and waste",
              ),
              finalAnswer: "Source → tank → pump → pipes → taps, plus safe waste disposal",
              steps: [
                [
                  "Choose source and storage",
                  "Borehole, dam or rainwater feeding a covered storage tank.",
                  "M1",
                ],
                [
                  "Describe distribution and waste",
                  "Pump and pipes to taps; septic tank or latrine sited away from water.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for a complete plan covering all four parts.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "renewable-energy-systems",
          title: "Renewable energy systems",
          summary:
            "Explain how solar and biogas systems work and choose a suitable renewable system for a given need.",
          lesson: {
            objectives: [
              "Name the main parts of a solar home system",
              "Describe how a biogas digester produces fuel",
              "Match a renewable system to a need such as lighting, cooking or pumping",
            ],
            explanation: [
              "Renewable energy systems use sources that nature replaces — sunlight, wind, water and biomass — instead of coal, oil or gas that run out. In Kenya, solar and biogas are the most common home-scale renewables.",
              "A solar home system has linked parts: the solar panel turns sunlight into electricity (DC), the charge controller manages charging, the battery stores electricity for night and cloudy days, the inverter changes DC into AC for normal appliances, and the lights and appliances use the power. If any part is missing or broken, the system does not work properly.",
              "A biogas digester turns animal waste (such as cow dung) and water into gas through the action of germs working without air. The gas collects in a dome or bag and flows through a pipe to a cooking stove. Slurry left after digestion is a good fertiliser for crops.",
              "Choosing a system depends on the need: solar suits lighting and small appliances off the grid; biogas suits cooking on farms with animals; small hydro or solar pumps suit water pumping. Compared with kerosene or firewood, renewables are cleaner, safer indoors and have low running costs once installed.",
            ],
            keyFacts: [
              {
                title: "Solar system parts",
                statement:
                  "Panel, charge controller, battery, inverter, then lights and appliances.",
              },
              {
                title: "Biogas",
                statement:
                  "Animal waste plus water produces cooking gas and fertiliser slurry.",
              },
              {
                title: "Renewable",
                statement:
                  "Sources nature replaces — sunlight, wind, water, biomass.",
              },
              {
                title: "Choosing",
                statement:
                  "Match the system to the need — solar for power, biogas for cooking.",
              },
            ],
            workedExample: {
              problem:
                "A family off the grid wants lights and phone charging at night. Which system fits and what parts are needed?",
              steps: [
                "Solar suits lighting and small appliances.",
                "Need panel, charge controller, battery, inverter and lights.",
              ],
              answer: "Solar home system with battery storage",
            },
            commonMistakes: [
              "Thinking a solar panel alone can power appliances at night — a battery is needed",
              "Forgetting the inverter is needed to run normal AC appliances",
              "Putting biogas slurry or waste near water sources",
            ],
            realLifeLink:
              "Many Kenyan homes and schools use solar home systems (SHS) for lighting, and dairy farms use biogas digesters for cooking.",
            diagrams: [solarSystemFlow, biogasFlow, renewableDesignTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Renewable energy",
              statement:
                "Energy from sources that are naturally replaced, such as sunlight, wind and biomass.",
            },
            {
              kind: "principle",
              title: "System parts must work together",
              statement:
                "A solar system needs panel, controller, battery, inverter and appliances all linked.",
            },
            {
              kind: "principle",
              title: "Match system to need",
              statement:
                "Choose the renewable system that fits the task — solar for power, biogas for cooking.",
            },
          ],
          questions: [
            q1(
              "pts6c-re-01",
              "standard",
              "Solar energy is called renewable because —",
              mcq(
                ["it never runs out and is replaced by nature",
                  "it is made in factories",
                  "it comes from coal",
                  "it can only be used once"],
                0,
              ),
              "it never runs out and is replaced by nature",
              [
                "Sunlight is naturally replaced every day.",
                "Recall the meaning of renewable.",
              ],
            ),
            q1(
              "pts6c-re-02",
              "foundation",
              "Which part of a solar system turns sunlight into electricity?",
              mcq(["The battery", "The solar panel", "The inverter", "The charge controller"], 1),
              "The solar panel",
              [
                "Panels convert sunlight into DC electricity.",
                "Match part to job.",
              ],
              solarSystemFlow,
            ),
            q1(
              "pts6c-re-03",
              "foundation",
              "What does the battery in a solar system do?",
              mcq(
                [
                  "Turns sunlight into power",
                  "Stores electricity for use at night or on cloudy days",
                  "Changes AC to DC",
                  "Protects the panel from rain",
                ],
                1,
              ),
              "Stores electricity for use at night or on cloudy days",
              [
                "Batteries store energy for when the sun is not shining.",
                "Recall the battery's role.",
              ],
            ),
            q1(
              "pts6c-re-04",
              "foundation",
              "The inverter in a solar system changes —",
              mcq(
                [
                  "DC electricity into AC for normal appliances",
                  "AC into DC",
                  "sunlight into heat",
                  "gas into electricity",
                ],
                0,
              ),
              "DC electricity into AC for normal appliances",
              [
                "The inverter makes stored DC usable by AC appliances.",
                "Recall the inverter's job.",
              ],
            ),
            q1(
              "pts6c-re-05",
              "foundation",
              "The charge controller's job is to —",
              mcq(
                [
                  "light the bulbs",
                  "control charging so the battery is not damaged",
                  "pump water",
                  "make biogas",
                ],
                1,
              ),
              "control charging so the battery is not damaged",
              [
                "Controllers protect the battery during charging.",
                "Match part to function.",
              ],
              solarSystemFlow,
            ),
            q1(
              "pts6c-re-06",
              "foundation",
              "A biogas digester produces gas mainly from —",
              mcq(
                ["coal and petrol",
                  "animal waste such as cow dung mixed with water",
                  "plastic bottles",
                  "solar panels"],
                1,
              ),
              "animal waste such as cow dung mixed with water",
              [
                "Germs break down dung and water to make gas.",
                "Recall the biogas feed.",
              ],
              biogasFlow,
            ),
            q1(
              "pts6c-re-07",
              "foundation",
              "Biogas is mainly used for —",
              mcq(["lighting only", "cooking", "refrigeration", "fishing"], 1),
              "cooking",
              [
                "Biogas burns cleanly and is used on stoves.",
                "Identify the main use.",
              ],
            ),
            q1(
              "pts6c-re-08",
              "standard",
              "The leftover slurry from a biogas digester is useful as —",
              mcq(["fuel for cars", "fertiliser for crops", "paint", "roofing sheet"], 1),
              "fertiliser for crops",
              [
                "Digested slurry is rich in nutrients for plants.",
                "Recall a by-product of biogas.",
              ],
            ),
            q1(
              "pts6c-re-09",
              "foundation",
              "Which energy source is NOT renewable?",
              mcq(["Solar", "Wind", "Kerosene", "Biogas"], 2),
              "Kerosene",
              [
                "Kerosene is a fossil fuel that runs out.",
                "Spot the non-renewable source.",
              ],
            ),
            q1(
              "pts6c-re-10",
              "standard",
              "A family wants lights at night in a home with no electricity connection. The best renewable choice is —",
              mcq(
                ["A biogas stove",
                  "A solar home system with battery",
                  "A kerosene lamp",
                  "A firewood stove"],
                1,
              ),
              "A solar home system with battery",
              [
                "Solar plus battery gives power after dark.",
                "Match system to need.",
              ],
              renewableDesignTable,
            ),
            q1(
              "pts6c-re-11",
              "standard",
              "Explain why a solar panel alone cannot light a house at night.",
              text(
                "the panel only produces power in sunlight; a battery stores energy for night use",
                "no sunlight at night so the battery must supply stored power",
              ),
              "The panel needs sunlight; the battery stores power for night",
              [
                "Link generation to storage in the system.",
                "Reason about day and night supply.",
              ],
            ),
            q1(
              "pts6c-re-12",
              "advanced",
              "A farm has plenty of cow dung but few trees for firewood. Suggest a renewable cooking solution and explain the benefit.",
              text(
                "a biogas digester — dung produces gas for cooking, saves trees and the slurry fertilises crops",
                "biogas from cow dung cooks without cutting trees",
              ),
              "Biogas digester — cooks using waste and gives fertiliser",
              [
                "Match waste resource to biogas system.",
                "Propose and justify the solution.",
              ],
            ),
            q1(
              "pts6c-re-13",
              "standard",
              "State two advantages of solar energy over kerosene for lighting a home.",
              text(
                "solar is safer (no open flame), cleaner (no smoke), and cheaper in the long run",
                "no smoke or fire risk and low running cost",
              ),
              "Safer, cleaner and cheaper running than kerosene",
              [
                "Compare safety, health and cost of both.",
                "Give two valid advantages.",
              ],
            ),
            q1(
              "pts6c-re-14",
              "standard",
              "What happens inside a biogas digester, and what is needed for it to work?",
              text(
                "germs break down dung and water without air to produce gas; it needs a steady supply of dung, water and warmth",
                "microbes digest the waste in the absence of air to make gas",
              ),
              "Germs digest waste without air to produce gas",
              [
                "Describe the digestion process and inputs.",
                "Explain how gas is produced.",
              ],
            ),
            q1(
              "pts6c-re-15",
              "advanced",
              "A school borehole pump needs power but the grid is unreliable. Which renewable option could suit and why?",
              text(
                "a solar-powered pump or small hydro scheme — renewable, works off-grid and has low running costs",
                "solar pump because it runs on sunlight with no fuel cost",
              ),
              "Solar-powered pump — runs off-grid with no fuel cost",
              [
                "Match pumping need to renewable supply.",
                "Choose and justify an option.",
              ],
              renewableDesignTable,
            ),
            q1(
              "pts6c-re-16",
              "advanced",
              "Compare using firewood and biogas for cooking in a Kenyan home. Which would you recommend for a family that keeps cows, and why?",
              text(
                "biogas is cleaner, safer indoors, uses cow dung that would pollute, and gives fertiliser; firewood smoke causes breathing problems and trees are destroyed — recommend biogas",
                "biogas recommended: cleaner, uses waste, renewable; firewood harms health and forests",
              ),
              "Biogas — cleaner, renewable and uses available cow dung",
              [
                "Weigh health, environment and resource availability.",
                "Compare then recommend.",
              ],
            ),
            q1(
              "pts6c-re-17",
              "standard",
              "Why is it important that all parts of a solar system — panel, controller, battery, inverter — are correctly connected?",
              text(
                "each part has a job in the chain; a missing or wrongly connected part stops the system working or can damage the battery",
                "the parts work in sequence; a fault breaks the whole system",
              ),
              "Each part has a job; a fault breaks the whole system",
              [
                "Systems fail if any link in the chain fails.",
                "Reason about system integration.",
              ],
              solarSystemFlow,
            ),
            bq({
              key: "pts6c-re-18",
              difficulty: "advanced",
              prompt:
                "A school in a sunny but treeless area wants lighting, phone charging and cooking for the boarding house. Design a renewable energy plan naming the systems and their key parts.",
              answer: text(
                "solar home system (panel, charge controller, battery, inverter) for lights and phones; biogas digester or improved cookstove fuelled by waste if animals are kept, otherwise solar cooker",
                "solar system for power plus biogas or solar cooking",
              ),
              finalAnswer: "Solar system for power plus biogas or solar cooking",
              steps: [
                [
                  "Choose power system",
                  "Solar panel, charge controller, battery and inverter for lights and phones.",
                  "M1",
                ],
                [
                  "Choose cooking solution",
                  "Biogas from animal waste if available, or solar cooking in a sunny area.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any sensible renewable combination covering power and cooking.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "technical-communication-and-innovation",
      title: "Technical Communication and Innovation",
      description:
        "Read and write technical documents and instructions, and apply design thinking to start small technology enterprises.",
      concepts: [
        makeConcept({
          slug: "technical-documents-and-instructions",
          title: "Technical documents and instructions",
          summary:
            "Identify parts of manuals and instructions, read safety symbols and follow step-by-step procedures.",
          lesson: {
            objectives: [
              "Name the main parts of a technical document",
              "Follow step-by-step instructions correctly",
              "Recognise common safety symbols and warnings",
            ],
            explanation: [
              "Technical documents are written or printed materials that tell people how to make, use, repair or maintain something. They include instruction manuals, labels, maintenance schedules, parts lists and safety notices. A good document has a title, a purpose, a list of materials or parts, clear step-by-step instructions, diagrams with labels, and warnings about dangers.",
              "Instructions must be followed in order. Skipping steps, doing them out of sequence, or ignoring warnings can ruin the product or cause injury. Numbers and symbols (such as '1.' '2.' '3.') show the order; arrows on diagrams show direction; words like 'first', 'then' and 'finally' guide the reader.",
              "Safety symbols communicate danger quickly without needing to read the language. A triangle with an exclamation mark means warning; a circle with a slash means forbidden; a flame means flammable; a lightning bolt means electrical danger; a skull and crossbones means poisonous. Warning notes in documents explain what could go wrong and how to stay safe, such as wearing goggles or keeping chemicals away from children.",
              "Labels on products give the name, contents, instructions for use, warnings, manufacturer and sometimes a batch number or expiry date. Reading labels before use prevents mistakes, and writing clear labels helps customers use a product correctly.",
            ],
            keyFacts: [
              {
                title: "Technical document",
                statement:
                  "Written material explaining how to make, use, repair or maintain something.",
              },
              {
                title: "Document parts",
                statement:
                  "Title, purpose, materials list, steps, diagrams, warnings.",
              },
              {
                title: "Order matters",
                statement:
                  "Steps must be followed in sequence; skipping or reordering causes errors.",
              },
              {
                title: "Safety symbols",
                statement:
                  "Triangle = warning, circle-slash = forbidden, flame = flammable, bolt = electricity, skull = poison.",
              },
            ],
            workedExample: {
              problem:
                "A manual for assembling a shelf says: '1. Fix the side panels. 2. Attach the back. 3. Fix the top.' Why must step 2 come before step 3?",
              steps: [
                "The back panel supports the structure before the top is fixed.",
                "Doing steps out of order can make the shelf unstable.",
              ],
              answer: "Order matters — each step prepares for the next",
            },
            commonMistakes: [
              "Skipping steps because they seem unimportant",
              "Ignoring warning symbols on chemicals or tools",
              "Reading only the title and missing the cautions at the end",
            ],
            realLifeLink:
              "Every appliance, medicine, pesticide and piece of equipment sold in Kenya comes with a label or manual that tells users how to stay safe.",
            diagrams: [documentTable, symbolTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Technical document",
              statement:
                "A document that gives information needed to make, use, repair or maintain a product or system.",
            },
            {
              kind: "principle",
              title: "Follow the order",
              statement:
                "Instructions are sequences; each step depends on the ones before it.",
            },
            {
              kind: "principle",
              title: "Warnings protect",
              statement:
                "Safety symbols and notes warn of dangers that could injure the user.",
            },
          ],
          questions: [
            q1(
              "pts6c-td-01",
              "foundation",
              "A technical document is —",
              mcq(
                ["a story book",
                  "written material explaining how to make, use or repair something",
                  "a shopping list only",
                  "a newspaper advertisement"],
                1,
              ),
              "written material explaining how to make, use or repair something",
              [
                "Technical documents carry practical instructions and information.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6c-td-02",
              "standard",
              "Which of these is NOT part of a typical instruction manual?",
              mcq(["Steps", "Warnings", "A fairy tale", "A parts list"], 2),
              "A fairy tale",
              [
                "Manuals contain practical parts, not stories.",
                "Identify the odd one out.",
              ],
              documentTable,
            ),
            q1(
              "pts6c-td-03",
              "foundation",
              "The list of materials needed to make a product is called the —",
              mcq(["title block", "materials or parts list", "legend", "index"], 1),
              "materials or parts list",
              [
                "Parts lists name everything needed.",
                "Match term to meaning.",
              ],
            ),
            q1(
              "pts6c-td-04",
              "standard",
              "In instructions, the words 'first', 'then' and 'finally' show —",
              mcq(
                ["the price",
                  "the order in which steps should be done",
                  "the colour of the product",
                  "the author's name"],
                1,
              ),
              "the order in which steps should be done",
              [
                "Sequence words guide the reader through steps.",
                "Recall the function of sequence words.",
              ],
            ),
            q1(
              "pts6c-td-05",
              "foundation",
              "A triangle with an exclamation mark is a symbol for —",
              mcq(["first aid", "warning — possible danger", "go ahead", "no entry"], 1),
              "warning — possible danger",
              [
                "The warning triangle alerts users to hazards.",
                "Match symbol to meaning.",
              ],
              symbolTable,
            ),
            q1(
              "pts6c-td-06",
              "foundation",
              "A circle with a diagonal slash means —",
              mcq(["warning", "forbidden — do not do this", "flammable", "poisonous"], 1),
              "forbidden — do not do this",
              [
                "The slash symbol prohibits an action.",
                "Recall the prohibited sign.",
              ],
              symbolTable,
            ),
            q1(
              "pts6c-td-07",
              "foundation",
              "Why must instruction steps be followed in order?",
              mcq(
                ["to make the work take longer",
                  "because each step prepares for the next; skipping causes errors",
                  "because the manual says so for fun",
                  "to use more materials"],
                1,
              ),
              "because each step prepares for the next; skipping causes errors",
              [
                "Steps are a sequence where order matters.",
                "Reason about sequential instructions.",
              ],
            ),
            q1(
              "pts6c-td-08",
              "foundation",
              "A flame symbol on a container warns that the contents are —",
              mcq(["cold", "flammable", "poisonous", "radioactive"], 1),
              "flammable",
              [
                "Flame means the substance can catch fire.",
                "Match symbol to hazard.",
              ],
              symbolTable,
            ),
            q1(
              "pts6c-td-09",
              "foundation",
              "A skull and crossbones symbol means the substance is —",
              mcq(["safe to drink", "poisonous", "flammable", "recyclable"], 1),
              "poisonous",
              [
                "Skull and crossbones warns of poison.",
                "Recall the danger symbol.",
              ],
              symbolTable,
            ),
            q1(
              "pts6c-td-10",
              "standard",
              "Labels on products are important because they —",
              mcq(
                ["make products expensive",
                  "tell users what the product is, how to use it and any warnings",
                  "hide the product's faults",
                  "replace the need for instructions"],
                1,
              ),
              "tell users what the product is, how to use it and any warnings",
              [
                "Labels carry essential use and safety information.",
                "Explain the purpose of labels.",
              ],
            ),
            q1(
              "pts6c-td-11",
              "standard",
              "Explain why a maintenance schedule is included in a technical manual.",
              text(
                "it tells the owner when and how to service the product so it lasts longer and stays safe",
                "to guide regular servicing and prevent breakdowns",
              ),
              "To tell owners when and how to service the product",
              [
                "Schedules prevent breakdowns and extend product life.",
                "Reason about the purpose of schedules.",
              ],
              documentTable,
            ),
            q1(
              "pts6c-td-12",
              "advanced",
              "A student assembling a model skips step 3 'attach the support struts' because they look unimportant. What could go wrong?",
              text(
                "the model may be unstable or collapse because later steps depend on the struts being in place first",
                "the structure could be weak or fall apart",
              ),
              "The model may be unstable or collapse",
              [
                "Every step supports the final result.",
                "Predict the effect of skipping a step.",
              ],
            ),
            q1(
              "pts6c-td-13",
              "advanced",
              "Name three things a warning note in a manual might tell the user.",
              text(
                "what could go wrong; what protective equipment to wear; what substances or actions to avoid",
                "the danger, the protective gear and what to avoid",
              ),
              "The danger, protective equipment and what to avoid",
              [
                "Warnings describe hazards and precautions.",
                "List three warning contents.",
              ],
            ),
            q1(
              "pts6c-td-14",
              "standard",
              "Why do diagrams in instructions often have labels and arrows?",
              text(
                "labels name the parts and arrows show where to put them or which way they face",
                "to identify parts and show direction of assembly",
              ),
              "To name parts and show where or which way to place them",
              [
                "Labels and arrows remove guesswork in assembly.",
                "Explain the role of labels and arrows.",
              ],
            ),
            q1(
              "pts6c-td-15",
              "standard",
              "A product label says 'Batch No. 45, best before June 2025'. What is the purpose of this information?",
              text(
                "to identify which batch the product came from and when it should be used by",
                "for tracing the batch and checking freshness",
              ),
              "To identify the batch and show the use-by date",
              [
                "Batch and date info help trace and date products.",
                "Interpret label information.",
              ],
            ),
            q1(
              "pts6c-td-16",
              "advanced",
              "You are writing instructions for making a simple paper kite. List four things your instructions should include besides the steps.",
              text(
                "a title and purpose; a list of materials needed; safety warnings such as flying away from power lines; a diagram with labels",
                "materials list, warnings and labelled diagram",
              ),
              "Materials list, warnings and labelled diagram",
              [
                "Good instructions need more than steps.",
                "Apply document structure knowledge.",
              ],
            ),
            q1(
              "pts6c-td-17",
              "standard",
              "A warning symbol shows a hand under a dripping tap with a red cross. What is it most likely warning about?",
              mcq(
                [
                  "Do not touch wet appliances or keep water away from electricity",
                  "The tap is broken",
                  "Water is free",
                  "Do not wash hands",
                ],
                0,
              ),
              "Do not touch wet appliances or keep water away from electricity",
              [
                "Water plus electricity is a shock hazard.",
                "Interpret the symbol in context.",
              ],
            ),
            bq({
              key: "pts6c-td-18",
              difficulty: "advanced",
              prompt:
                "Write the outline of an instruction sheet for a class project that builds a simple wooden stool. Include the parts a reader needs.",
              answer: text(
                "title and purpose; materials list (timber, saw, hammer, nails, sandpaper); numbered steps for cutting, joining and finishing; safety warnings; diagram with labels",
                "title, materials, ordered steps, warnings and labelled diagram",
              ),
              finalAnswer: "Title, purpose, materials, ordered steps, warnings and labelled diagram",
              steps: [
                [
                  "List the document parts",
                  "Title/purpose, materials list, numbered steps, warnings, labelled diagram.",
                  "M1",
                ],
                [
                  "Order and complete the instructions",
                  "Steps in correct sequence with clear warnings.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for all required parts of a technical document.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "entrepreneurship-in-technology",
          title: "Entrepreneurship in technology",
          summary:
            "Identify needs, design and test products, cost them and run a small technology enterprise with proper records.",
          lesson: {
            objectives: [
              "Define entrepreneurship and identify a need in the community",
              "Describe steps from idea to product: prototype, costing, quality, marketing",
              "Explain why record keeping matters in a small business",
            ],
            explanation: [
              "Entrepreneurship is starting and running a business to make a profit by solving a need. A technology entrepreneur uses skills and tools to make products — a carpenter making furniture, a young person moulding soap, or a group making fuel briquettes from sawdust.",
              "Every business starts with an idea. The first step is identifying a need — something people want or a problem they will pay to solve. Then the entrepreneur designs the product, builds a prototype (a first working sample) to test it, calculates the cost of materials, tools and labour to set a fair price, and checks quality before selling.",
              "Marketing means telling potential customers about the product — through demonstrations, samples, word of mouth or simple adverts. Good quality and fair prices bring repeat customers. The business must also keep records: writing down every item made, every shilling received and spent. Records show whether the business is making profit and help plan for the future.",
              "Small technology enterprises fit Kenya's informal sector: soap and detergent making, fuel briquettes from charcoal dust and sawdust, recycled paper products, woven baskets, metal works and farm supplies. Youth groups and self-help groups often start such projects. Success needs planning, quality, honest pricing and careful record keeping.",
            ],
            keyFacts: [
              {
                title: "Entrepreneurship",
                statement:
                  "Starting and running a business to earn profit by meeting a need.",
              },
              {
                title: "Steps",
                statement:
                  "Identify need → design → prototype → cost → produce → market → keep records.",
              },
              {
                title: "Costing",
                statement:
                  "Price covers materials, tools, labour and a profit margin.",
              },
              {
                title: "Records",
                statement:
                  "Write down money in, money out and items sold to know if you are profitable.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru makes 10 soap bars. Materials cost KSh 200 and she wants KSh 50 profit. What should each bar cost if she sells all 10?",
              steps: [
                "Total cost + profit = 200 + 50 = KSh 250 for 10 bars.",
                "Price per bar = 250 ÷ 10 = KSh 25.",
              ],
              answer: "KSh 25 per bar",
            },
            commonMistakes: [
              "Starting to make products before checking that people want them",
              "Pricing too low to cover costs — no profit means no business",
              "Not writing down sales, so profit cannot be measured",
            ],
            realLifeLink:
              "Jua Kali workshops and youth enterprise groups across Kenya turn skills into income — welding, carpentry, food processing and recycling are common starts.",
            diagrams: [businessTable, enterpriseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Entrepreneurship",
              statement:
                "The process of creating and running a business that meets a need and earns profit.",
            },
            {
              kind: "principle",
              title: "Need first",
              statement:
                "A successful product solves a real need that customers will pay for.",
            },
            {
              kind: "principle",
              title: "Records show profit",
              statement:
                "Writing down income and expenses reveals whether the business succeeds.",
            },
          ],
          questions: [
            q1(
              "pts6c-en-01",
              "foundation",
              "Entrepreneurship means —",
              mcq(
                ["working for a salary only",
                  "starting and running a business to earn profit by meeting a need",
                  "saving money in a bank",
                  "selling land"],
                1,
              ),
              "starting and running a business to earn profit by meeting a need",
              [
                "Entrepreneurs create businesses that solve needs.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts6c-en-02",
              "foundation",
              "The first step in starting a technology business is —",
              mcq(
                ["buying machines",
                  "identifying a need or problem people will pay to solve",
                  "advertising widely",
                  "hiring many workers"],
                1,
              ),
              "identifying a need or problem people will pay to solve",
              [
                "Businesses start by finding what customers need.",
                "Order the business steps.",
              ],
              businessTable,
            ),
            q1(
              "pts6c-en-03",
              "foundation",
              "A prototype is —",
              mcq(
                ["the final advertisement",
                  "a first working sample built to test the idea",
                  "the price list",
                  "a type of machine"],
                1,
              ),
              "a first working sample built to test the idea",
              [
                "Prototypes test the product before full production.",
                "Recall the meaning of prototype.",
              ],
            ),
            q1(
              "pts6c-en-04",
              "foundation",
              "Which of these is a small technology enterprise a student could start?",
              mcq(
                ["Making fuel briquettes from sawdust and charcoal dust",
                  "Building a shopping mall",
                  "Running a bank",
                  "Mining gold"],
                0,
              ),
              "Making fuel briquettes from sawdust and charcoal dust",
              [
                "Small enterprises use simple materials and skills.",
                "Spot the realistic enterprise.",
              ],
              enterpriseTable,
            ),
            q1(
              "pts6c-en-05",
              "foundation",
              "Costing a product means —",
              mcq(
                ["counting only the selling price",
                  "adding up materials, tools and labour to find what it costs to make",
                  "giving the product away",
                  "measuring its weight"],
                1,
              ),
              "adding up materials, tools and labour to find what it costs to make",
              [
                "Costing finds the true production cost.",
                "Recall the meaning of costing.",
              ],
            ),
            q1(
              "pts6c-en-06",
              "standard",
              "The selling price of a product should normally cover —",
              mcq(
                ["only the materials",
                  "materials, labour and leave a profit",
                  "nothing",
                  "only transport"],
                1,
              ),
              "materials, labour and leave a profit",
              [
                "Price must cover costs plus profit.",
                "Reason about pricing.",
              ],
            ),
            q1(
              "pts6c-en-07",
              "standard",
              "Keeping business records means writing down —",
              mcq(
                ["only the owner's name",
                  "money in, money out and items sold",
                  "the weather",
                  "only big expenses"],
                1,
              ),
              "money in, money out and items sold",
              [
                "Records track all income and spending.",
                "Recall what records include.",
              ],
            ),
            q1(
              "pts6c-en-08",
              "foundation",
              "Marketing a product means —",
              mcq(
                ["hiding it from customers",
                  "telling potential customers about it so they buy",
                  "making it more expensive",
                  "throwing it away"],
                1,
              ),
              "telling potential customers about it so they buy",
              [
                "Marketing promotes the product to buyers.",
                "Recall the meaning of marketing.",
              ],
            ),
            q1(
              "pts6c-en-09",
              "foundation",
              "Quality control in a small business means —",
              mcq(
                ["making products as fast as possible",
                  "checking products meet the design before selling them",
                  "selling only to friends",
                  "using the cheapest materials always"],
                1,
              ),
              "checking products meet the design before selling them",
              [
                "Quality checks protect the business's reputation.",
                "Recall quality control.",
              ],
            ),
            q1(
              "pts6c-en-10",
              "standard",
              "An entrepreneur notices that market women struggle to carry heavy water containers. A good business idea could be —",
              mcq(
                ["a lighter, stronger water container",
                  "a faster bicycle only for men",
                  "a phone repair shop far away",
                  "a cinema"],
                0,
              ),
              "a lighter, stronger water container",
              [
                "The idea solves a real observed need.",
                "Link need to product idea.",
              ],
            ),
            q1(
              "pts6c-en-11",
              "standard",
              "Otieno makes 20 woven baskets. Materials cost KSh 400 and he wants KSh 100 profit. Find the price per basket if all are sold.",
              num(25, "KSh"),
              "KSh 25",
              [
                "Total = 400 + 100 = KSh 500 for 20 baskets.",
                "500 ÷ 20 = KSh 25 per basket.",
              ],
            ),
            q1(
              "pts6c-en-12",
              "standard",
              "Amina moulds soap bars. Each bar costs KSh 30 to make including everything, and she wants to earn KSh 10 profit per bar. What should the selling price be?",
              num(40, "KSh"),
              "KSh 40",
              [
                "Cost KSh 30 + profit KSh 10 = KSh 40.",
                "Add cost and profit for the price.",
              ],
            ),
            q1(
              "pts6c-en-13",
              "standard",
              "Explain why a business should make and test a prototype before producing many items.",
              text(
                "the prototype shows whether the product works and is liked before spending money on full production",
                "to test the idea cheaply and avoid wasting materials on a flawed product",
              ),
              "To test the product cheaply before full production",
              [
                "Prototypes reduce risk and waste.",
                "Reason about the purpose of prototyping.",
              ],
            ),
            q1(
              "pts6c-en-14",
              "advanced",
              "A student group wants to start making briquettes from charcoal dust. List three things they must do before selling.",
              text(
                "identify the need; design and test a prototype; calculate costs to set a fair price",
                "find customers' need, build and test the product, and cost it",
              ),
              "Identify need, prototype and test, then cost for pricing",
              [
                "Follow the business steps in order.",
                "List three correct preparation steps.",
              ],
              businessTable,
            ),
            q1(
              "pts6c-en-15",
              "advanced",
              "Why is it risky for an entrepreneur to skip keeping records?",
              text(
                "without records they cannot tell if the business is making profit or losing money, so they cannot make good decisions",
                "they would not know what they earn or spend",
              ),
              "They cannot tell if the business is profitable",
              [
                "Records reveal profit or loss.",
                "Reason about the value of records.",
              ],
            ),
            q1(
              "pts6c-en-16",
              "advanced",
              "Kamau sells 50 improved cooking stoves at KSh 600 each. Materials and labour cost him KSh 350 per stove. Calculate his total profit if all are sold.",
              num(12500, "KSh"),
              "KSh 12,500",
              [
                "Profit per stove = 600 - 350 = KSh 250.",
                "Total profit = 250 × 50 = KSh 12,500.",
              ],
            ),
            q1(
              "pts6c-en-17",
              "standard",
              "Two students want to start a business making recycled-paper notebooks. Give two ways they could find out if enough people will buy them.",
              text(
                "ask potential customers; sell a small prototype batch and see if people buy; look at what similar products sell",
                "talk to customers and test a small batch",
              ),
              "Ask customers and test a small batch",
              [
                "Market research before full production reduces risk.",
                "Suggest two valid research methods.",
              ],
            ),
            bq({
              key: "pts6c-en-18",
              difficulty: "advanced",
              prompt:
                "A form four student group wants to start a small business making soap from local materials. Outline a business plan covering the need, product, costing, quality and records.",
              answer: text(
                "need — clean affordable soap; product — moulded soap bars; costing — materials plus labour plus profit sets price; quality — check each batch; records — write down sales and expenses",
                "any complete plan covering need, product, cost, quality and records",
              ),
              finalAnswer: "Need → product → cost → quality → records plan",
              steps: [
                [
                  "Identify need and product",
                  "Affordable soap for the community; moulded bars from local materials.",
                  "M1",
                ],
                [
                  "Cover costing, quality and records",
                  "Price = materials + labour + profit; check batches; record sales and expenses.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for covering all five business plan parts.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
