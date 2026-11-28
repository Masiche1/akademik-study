import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Agriculture, Strand 1: Conservation of Resources.
 * Sub-strands: Soil Conservation Measures; Water Harvesting and Storage. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const erosionTable = table(
  ["Cause of soil erosion", "How it happens", "Example in Kenya"],
  [
    [
      "Running water",
      "Rain or rivers wash away topsoil",
      "Gullies on farms in the highlands after heavy rains",
    ],
    [
      "Wind",
      "Strong winds blow loose soil away",
      "Dust storms in the ASALs of northern Kenya",
    ],
    [
      "Overgrazing",
      "Too many animals eat all the grass, exposing soil",
      "Overstocked ranches in Kajiado",
    ],
    [
      "Deforestation",
      "Removing trees leaves soil bare",
      "Hillsides cleared for settlement or charcoal",
    ],
  ],
  "Causes of soil erosion",
);

const soilMethodsTable = table(
  ["Method", "What the farmer does", "How it conserves soil"],
  [
    [
      "Contour ploughing",
      "Ploughs and plants along lines of equal height, across the slope",
      "Rain flows slowly along the furrows instead of washing soil downhill",
    ],
    [
      "Terracing",
      "Cuts flat steps into steep slopes and farms each step",
      "Each terrace holds water and soil in place",
    ],
    [
      "Planting cover crops / grass strips",
      "Grows grass or cover crops between crop rows",
      "Roots hold the soil and leaves protect it from rain",
    ],
    [
      "Agroforestry",
      "Plants trees or shrubs among crops",
      "Tree roots bind soil; leaves reduce rain impact",
    ],
    [
      "Mulching",
      "Covers soil with dry leaves, grass or straw",
      "Protects soil from sun and heavy rain",
    ],
  ],
  "Soil conservation measures",
);

const waterMethodsTable = table(
  ["Method", "How it works", "Best for"],
  [
    [
      "Roof catchment",
      "Rain is collected from iron-sheet roofs into gutters and a tank",
      "Homes and schools with iron roofs",
    ],
    [
      "Sand dams",
      "Sandy riverbeds are dammed; sand traps water that seeps into the riverbed",
      "Arid and semi-arid areas like Kitui",
    ],
    [
      "Dams and pans",
      "Rainwater is stored behind an earthen or stone wall",
      "Communities and farms",
    ],
    [
      "Boreholes and wells",
      "Water is pumped or drawn from underground",
      "Areas with good groundwater",
    ],
    [
      "Treadle pumps",
      "Foot-powered pumps lift water from shallow wells to farms",
      "Smallholder irrigation",
    ],
  ],
  "Water harvesting and storage methods",
);

const soilFlow = flow(
  "How erosion happens and how to stop it",
  [
    [
      "Rain falls on bare soil",
      "Without cover, raindrops hit the soil directly and loosen it.",
    ],
    [
      "Water flows downhill",
      "On slopes, running water carries the loosened soil away.",
    ],
    [
      "Soil is lost",
      "The fertile topsoil disappears, leaving poor, hard ground.",
    ],
    [
      "Cover the soil",
      "Terraces, grass strips, mulching and trees protect the soil.",
    ],
    [
      "Soil stays fertile",
      "Conserved soil keeps producing good crops year after year.",
    ],
  ],
  {
    caption:
      "Conservation breaks the erosion cycle by covering and holding the soil.",
  },
);

const waterFlow = flow(
  "Harvesting and storing rainwater",
  [
    ["Rain falls", "Rainwater runs off roofs, roads and fields."],
    [
      "Catch it",
      "Gutters and channels direct water into a tank, dam or sand dam.",
    ],
    ["Store it", "Tanks, pans and sand dams keep water for the dry season."],
    [
      "Use it wisely",
      "Use stored water for crops, animals and household needs.",
    ],
  ],
  { caption: "Harvested water bridges the dry season when rains fail." },
);

/* ------------------------------------------------------------------ */
/* Strand: Conservation of Resources                                    */
/* ------------------------------------------------------------------ */

export const conservationResources: StrandSeed = {
  slug: "conservation-of-resources",
  title: "Conservation of Resources",
  subStrands: [
    {
      slug: "soil-conservation-measures",
      title: "Soil Conservation Measures",
      description:
        "Understand soil erosion and practise methods that keep soil fertile on farms and school plots.",
      concepts: [
        makeConcept({
          slug: "soil-erosion-and-conservation-measures",
          title: "Soil erosion and conservation measures",
          summary:
            "Explain the causes of soil erosion and describe practical conservation methods such as contour ploughing and terracing.",
          lesson: {
            objectives: [
              "Define soil erosion and name its causes",
              "Describe at least four soil conservation measures",
              "Choose a suitable conservation method for a given farm situation",
            ],
            explanation: [
              "Soil is the most important resource for farming — without fertile soil there is no food. Soil erosion is the wearing away and movement of soil by agents such as water, wind and careless farming. Once the dark, fertile topsoil is washed or blown away, the land becomes poor and unproductive.",
              "Water causes the most erosion in Kenya's highlands. When heavy rain falls on bare soil on a slope, it loosens the soil and carries it downhill, forming gullies. Wind causes erosion in dry areas where bare soil is loose. Overgrazing and deforestation make erosion worse because grass and tree roots no longer hold the soil.",
              "Farmers conserve soil by working with the shape of the land. Contour ploughing means ploughing and planting along lines of equal height, across the slope, so rain flows slowly in furrows instead of carrying soil. Terracing cuts flat steps into steep hillsides. Planting grass strips or cover crops between rows holds soil with roots, and mulching covers it from rain impact. Agroforestry adds trees whose roots bind the soil.",
              "Soil conservation is cheap compared to the loss it prevents. A farmer who terraces a slope keeps the topsoil, gets better yields and protects the land for the next generation. The same methods are used in school gardens, so learners can practise them.",
            ],
            keyFacts: [
              {
                title: "Soil erosion",
                statement:
                  "The wearing away and movement of soil by water, wind or careless farming.",
              },
              {
                title: "Contour ploughing",
                statement:
                  "Ploughing and planting along lines of equal height across the slope.",
              },
              {
                title: "Terracing",
                statement:
                  "Cutting flat steps into steep slopes so each holds water and soil.",
              },
              {
                title: "Cover",
                statement:
                  "Grass strips, cover crops, mulch and trees protect soil from rain and wind.",
              },
            ],
            workedExample: {
              problem:
                "A farmer on a steep hillside in Kericho loses soil every rainy season. Recommend two conservation methods and explain why each helps.",
              steps: [
                "The land is steep, so terracing fits: flat steps hold soil and water in place.",
                "Contour ploughing also helps: furrows across the slope slow rainwater.",
                "Add grass strips or mulching to cover bare soil between rows.",
              ],
              answer:
                "Terracing and contour ploughing, supported by grass strips or mulching",
            },
            commonMistakes: [
              "Thinking erosion only happens in deserts — it happens wherever bare soil meets rain or wind",
              "Ploughing up and down a slope, which creates channels that speed up water and worsen erosion",
              "Believing conservation costs too much — grass strips and mulching use materials already on the farm",
            ],
            realLifeLink:
              "In the Aberdares and Mau highlands, farmers use terraces and grass strips on tea and coffee farms, which is why those regions still have deep, fertile soils after decades of farming.",
            diagrams: [erosionTable, soilMethodsTable, soilFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil erosion",
              statement:
                "The wearing away and movement of soil by agents such as water, wind and careless farming.",
            },
            {
              kind: "principle",
              title: "Contour farming",
              statement:
                "Working across the slope slows water and holds soil in place.",
            },
            {
              kind: "principle",
              title: "Cover the soil",
              statement:
                "Vegetation, mulch and trees protect soil from rain impact and wind.",
            },
          ],
          questions: [
            vq({
              key: "ss7-agri-soil-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Method", "How it conserves soil"],
                [
                  ["Contour ploughing", "Slows rainwater along furrows"],
                  ["Terracing", "Flat steps hold soil on steep slopes"],
                  ["Mulching", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Water is pumped uphill",
                  "Covers soil so rain cannot loosen it directly",
                  "Removes all trees from the farm",
                  "Plants crops in straight rows downhill",
                ],
                1,
              ),
              finalAnswer: "Covers soil so rain cannot loosen it directly",
              steps: [
                s(
                  "Mulch covers the soil and absorbs rain impact",
                  "Recall the function of mulching.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-soil-2",
              difficulty: "foundation",
              prompt: "Soil erosion is best defined as:",
              answer: mcq(
                [
                  "Adding fertiliser to soil",
                  "The wearing away and movement of soil by water, wind or careless farming",
                  "Planting trees on a farm",
                  "Digging a water pan",
                ],
                1,
              ),
              finalAnswer:
                "The wearing away and movement of soil by water, wind or careless farming",
              steps: [
                s(
                  "Erosion is the loss of soil to agents like water and wind",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-soil-3",
              difficulty: "standard",
              prompt:
                "A farmer in Baringo notices gullies forming on her sloping field after every rain. Name two conservation methods she should use and explain each.",
              answer: text(
                "terracing — flat steps hold soil and water; contour ploughing — furrows across the slope slow water; (also grass strips or mulching)",
                "terracing and contour ploughing or grass strips to hold soil on the slope",
              ),
              finalAnswer:
                "Terracing and contour ploughing (or grass strips/mulching) to hold soil on the slope",
              steps: [
                s(
                  "Name a method suited to sloping land",
                  "Choose terracing or contour methods.",
                  "M1",
                ),
                s(
                  "Explain how each holds soil or slows water",
                  "Link method to effect.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-soil-4",
              difficulty: "standard",
              prompt: "Explain why overgrazing makes soil erosion worse.",
              answer: text(
                "too many animals eat all the grass, leaving bare soil that wind and rain can easily carry away",
                "bare soil from overgrazing is easily eroded by wind and rain",
              ),
              finalAnswer:
                "Overgrazing removes the grass cover, leaving bare soil that wind and rain can easily erode",
              steps: [
                s(
                  "Grass roots and cover hold soil",
                  "State the protective role of vegetation.",
                  "M1",
                ),
                s(
                  "Overgrazing removes that cover",
                  "Link overgrazing to erosion.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-soil-5",
              difficulty: "advanced",
              prompt:
                "A class garden on a slope loses topsoil every rainy season. The school has little money. Recommend a low-cost conservation plan and justify each choice.",
              answer: text(
                "plant grass strips or cover crops between crop rows (free or cheap), mulch with dry leaves and grass (available on site), and plough/plant along the contour; all use local materials and labour rather than expensive structures",
                "grass strips, mulching and contour planting using local materials at low cost",
              ),
              finalAnswer:
                "Grass strips, mulching with dry vegetation and contour planting — all low-cost methods using materials already available",
              steps: [
                s(
                  "Choose methods needing little money",
                  "Select grass strips, mulch or contour work.",
                  "M1",
                ),
                s(
                  "Justify using local, free materials",
                  "Explain the cost reasoning.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "water-harvesting-and-storage",
      title: "Water Harvesting and Storage",
      description:
        "Harvest rainwater and store it for use during dry periods on farms and at home.",
      concepts: [
        makeConcept({
          slug: "harvesting-and-storing-water-for-farming",
          title: "Harvesting and storing water for farming",
          summary:
            "Describe methods of harvesting rainwater — roof catchments, sand dams and pans — and storing it for the dry season.",
          lesson: {
            objectives: [
              "Explain why water harvesting matters in Kenya",
              "Describe roof catchments, sand dams and other storage methods",
              "Match a water harvesting method to a given situation",
            ],
            explanation: [
              "Kenya is not a water-rich country. Many areas receive rain only in two seasons, and rainfall is unreliable — a season can fail completely. Farmers who depend only on rain often lose whole crops when the rains fail. Harvesting and storing water is therefore essential for food security.",
              "Roof catchment is the simplest method: rain falling on an iron-sheet roof flows through gutters into a tank, where it is stored for household use, cooking, washing and small gardens. In schools and homes, a tank of a few thousand litres can supply a family through a dry spell.",
              "In dry areas such as Kitui and Makueni, sand dams are used. A wall is built across a sandy riverbed; when it rains, water collects behind the wall and soaks into the sand. The sand stores water underground, and a well or scoop hole beside the dam provides water months after the rains.",
              "Other methods include earth dams and pans, where rainwater is stored behind an earthen wall for livestock and irrigation, and boreholes or wells for areas with groundwater. Treadle pumps — foot-powered pumps — lift water from shallow wells to irrigate small farms. Whatever the method, stored water must be used wisely: clean containers, covered tanks and fair sharing prevent disease and conflict.",
            ],
            keyFacts: [
              {
                title: "Roof catchment",
                statement:
                  "Rain from an iron roof is channelled through gutters into a storage tank.",
              },
              {
                title: "Sand dam",
                statement:
                  "A dam across a sandy riverbed that stores water in the sand for months.",
              },
              {
                title: "Pans and dams",
                statement:
                  "Rainwater stored behind an earthen or stone wall for farms and animals.",
              },
              {
                title: "Treadle pump",
                statement:
                  "A foot-powered pump that lifts water from shallow wells for irrigation.",
              },
            ],
            workedExample: {
              problem:
                "A school in Kitui has iron-sheet roofs but no running water. Recommend a harvesting method and explain how it helps the school garden.",
              steps: [
                "Iron roofs are ideal for roof catchment.",
                "Fit gutters and a storage tank.",
                "Store rain for the dry season and use it to water the garden.",
              ],
              answer:
                "Roof catchment into a tank; stored rainwater can irrigate the garden during dry periods",
            },
            commonMistakes: [
              "Thinking water harvesting is only for big farms — roof tanks and small pans work for homes and schools",
              "Letting stored water become dirty or stagnant — tanks need covers and cleaning",
              "Building a sand dam in a rocky riverbed — sand dams need sandy riverbeds to store water",
            ],
            realLifeLink:
              "Over 1,000 sand dams in Kitui County have transformed dry villages, providing water for people, animals and school gardens months after the rains end.",
            diagrams: [waterMethodsTable, waterFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Water harvesting",
              statement:
                "Collecting and storing rainwater for use when rains fail.",
            },
            {
              kind: "property",
              title: "Roof catchment",
              statement:
                "Iron-sheet roofs channel rain into gutters and tanks.",
            },
            {
              kind: "property",
              title: "Sand dam",
              statement:
                "Stores rainwater in sand within a dammed sandy riverbed.",
            },
          ],
          questions: [
            vq({
              key: "ss7-agri-water-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Method", "Best for"],
                [
                  ["Roof catchment", "Homes and schools with iron roofs"],
                  ["Sand dams", "Arid areas with sandy riverbeds"],
                  ["Treadle pumps", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Areas with no rainfall at all",
                  "Smallholder irrigation from shallow wells",
                  "Large hydroelectric plants",
                  "Desalinating sea water",
                ],
                1,
              ),
              finalAnswer: "Smallholder irrigation from shallow wells",
              steps: [
                s(
                  "Treadle pumps lift water from shallow wells to farms",
                  "Recall the method's use.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-water-2",
              difficulty: "foundation",
              prompt: "Water harvesting is important in Kenya mainly because:",
              answer: mcq(
                [
                  "There is too much water in rivers",
                  "Rainfall is seasonal and unreliable in many areas",
                  "All water in Kenya is salty",
                  "Farms do not need water",
                ],
                1,
              ),
              finalAnswer: "Rainfall is seasonal and unreliable in many areas",
              steps: [
                s(
                  "Many areas have short, unreliable rainy seasons",
                  "Recall the reason.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-water-3",
              difficulty: "standard",
              prompt:
                "Describe how a sand dam stores water and where it is most suitable.",
              answer: text(
                "a wall is built across a sandy riverbed; rainwater soaks into the sand and is stored underground, providing water for months; best in arid areas like Kitui",
                "water is stored in the sand behind a dam on a sandy riverbed; suitable for dry areas",
              ),
              finalAnswer:
                "A dam on a sandy riverbed stores rainwater in the sand for months; suitable for arid areas such as Kitui",
              steps: [
                s(
                  "Explain the storage mechanism in sand",
                  "Describe how water is held.",
                  "M1",
                ),
                s(
                  "State the suitable environment",
                  "Name arid/sandy riverbed areas.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-water-4",
              difficulty: "standard",
              prompt:
                "A family in Nakuru has an iron-sheet roof and wants water for their kitchen garden during the dry season. Which method should they use and why?",
              answer: text(
                "roof catchment — rain from the iron roof flows through gutters into a tank, and the stored water can irrigate the garden in the dry season",
                "roof catchment into a tank for garden irrigation",
              ),
              finalAnswer:
                "Roof catchment: gutters channel rain into a tank whose stored water irrigates the garden in the dry season",
              steps: [
                s(
                  "Match iron roofs to roof catchment",
                  "Choose the fitting method.",
                  "M1",
                ),
                s(
                  "Link stored water to garden irrigation",
                  "Explain the benefit.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-water-5",
              difficulty: "advanced",
              prompt:
                "A community in an arid area must choose between a sand dam and a borehole for dry-season water. Compare the two and recommend one, giving reasons.",
              answer: text(
                "a sand dam stores rainwater in sand for months at low cost where riverbeds are sandy, while a borehole gives year-round water but costs much more to drill and maintain; choose sand dam if a sandy riverbed exists and budget is limited, borehole if groundwater is reliable and funds allow",
                "sand dam is cheaper where sandy riverbeds exist; borehole is reliable but expensive; recommend based on site and budget",
              ),
              finalAnswer:
                "Choose a sand dam if a sandy riverbed exists and funds are limited; choose a borehole for reliable year-round water if funds allow",
              steps: [
                s(
                  "Compare cost and reliability of both options",
                  "Give a balanced comparison.",
                  "M1",
                ),
                s(
                  "Recommend one with site and budget reasons",
                  "Justify the choice.",
                  "A1",
                ),
              ],
              notes: [
                "Accept either recommendation if justified against the local conditions.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
