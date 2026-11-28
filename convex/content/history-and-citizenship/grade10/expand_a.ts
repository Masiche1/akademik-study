import { bq, q1, mcq, text, table, flow, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 10 History and Citizenship — expansion strand.
 * Covers curriculum gaps not in the four existing strands:
 * pre-colonial Kenyan societies, the struggle for independence,
 * post-independence Kenya, the world wars and the Cold War,
 * governance and democracy, and human rights and citizenship. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const preColonialTable = table(
  ["Community", "Main area", "Way of life"],
  [
    ["Swahili city-states", "Coast (Mombasa, Malindi, Kilwa)", "Long-distance trade, Islam, dhows"],
    ["Mijikenda", "Coastal hinterland", "Fortified kaya settlements, agriculture"],
    ["Akamba", "Eastern Kenya", "Ironworking, trade between coast and interior"],
    ["Kalenjin", "Rift Valley", "Pastoralism, age-set organisation"],
    ["Maasai", "Rift Valley", "Cattle herding, warrior age sets"],
    ["Kikuyu", "Central Highlands", "Agriculture, mbari clans, riika age sets"],
  ],
  "Pre-colonial Kenyan communities and ways of life",
);

const independenceFlow = flow(
  "The road to Kenyan independence",
  [
    [
      "Colonial grievances",
      "Land alienation, the kipande, heavy taxes and forced labour anger Africans.",
    ],
    [
      "Early protests",
      "Organisations like the East African Association (1919) and KCA (1924) campaign for African rights.",
    ],
    [
      "Armed struggle",
      "Mau Mau fighters and Dedan Kimathi fight British rule from 1952.",
    ],
    [
      "Lancaster conferences",
      "1960 and 1962 conferences agree the framework for majority rule.",
    ],
    [
      "Uhuru 1963",
      "Jomo Kenyatta becomes Prime Minister and Kenya becomes independent on 12 December 1963.",
    ],
  ],
  {
    caption:
      "Independence came through protest, armed struggle and negotiated conferences.",
  },
);

const governmentTable = table(
  ["Arm of government", "Function in Kenya", "Example"],
  [
    ["Executive", "Implements laws and runs the country", "President and Cabinet"],
    ["Legislature", "Makes laws", "National Assembly and Senate"],
    ["Judiciary", "Interprets laws and settles disputes", "Supreme Court and lower courts"],
    ["County government", "Delivers devolved services locally", "47 counties led by governors"],
  ],
  "The arms of government in Kenya under the 2010 Constitution",
);

const coldWarFlow = flow(
  "Origins of the Cold War",
  [
    [
      "1945: victory in WWII",
      "The wartime alliance between the USA and USSR quickly breaks down over how to rebuild Europe.",
    ],
    [
      "Iron Curtain and blocs",
      "Eastern Europe falls under Soviet influence; Western Europe turns to the USA.",
    ],
    [
      "Containment and the Truman Doctrine (1947)",
      "The USA vows to stop communism spreading and supports Greece and Turkey.",
    ],
    [
      "Military alliances",
      "NATO forms in 1949; the Warsaw Pact answers in 1955.",
    ],
    [
      "Nuclear arms race",
      "Both sides stockpile nuclear weapons, creating a tense balance of deterrence.",
    ],
  ],
  {
    caption:
      "The Cold War was a rivalry without direct war between the two superpowers.",
  },
);

const rightsTable = table(
  ["Category", "Examples of rights"],
  [
    ["Civil and political", "Life, liberty, fair trial, freedom of speech, religion and association"],
    ["Economic, social and cultural", "Work, health care, education, food, shelter, culture"],
    ["Group rights", "Rights of women, children, minorities and persons with disabilities"],
  ],
  "Main categories of human rights",
);

/* ------------------------------------------------------------------ */
/* Strand: Expanded Themes in History and Citizenship                   */
/* ------------------------------------------------------------------ */

export const history10ExpandA: StrandSeed = {
  slug: "expanded-themes-in-history-and-citizenship",
  title: "Expanded Themes in History and Citizenship",
  subStrands: [
    {
      slug: "precolonial-societies-and-independence",
      title: "Pre-colonial Societies and the Independence Struggle",
      description:
        "Study how Kenyan communities were organised before colonisation and how Kenyans fought colonial rule to win independence.",
      concepts: [
        /* ============================================================ */
        /* Concept 1: Pre-colonial societies in Kenya                   */
        /* ============================================================ */
        makeConcept({
          slug: "precolonial-societies-in-kenya",
          title: "Pre-colonial societies in Kenya",
          summary:
            "Describe the main pre-colonial communities of Kenya, their ways of life, political organisation and religious beliefs.",
          lesson: {
            objectives: [
              "Identify the major pre-colonial communities of Kenya and their regions",
              "Explain how each community organised its political and social life",
              "Describe the role of religion, age sets and trade in these societies",
            ],
            explanation: [
              "Before European contact, Kenya was home to many distinct communities, each adapted to its environment. On the coast, Swahili city-states such as Mombasa, Malindi and Kilwa traded with Arabia, India and China. They built dhows, practised Islam and used the sea as their highway, while the Mijikenda people of the hinterland built fortified settlements called kayas.",
              "In the interior, the Akamba became famous for ironworking and as middlemen who linked the coast with inland markets, trading salt, beads, ivory and iron goods. In the Rift Valley, the Kalenjin and the Maasai practised pastoralism — herding cattle, sheep and goats — and organised society around age sets, groups of young men and women who passed through life stages together, including the warrior stage.",
              "In the Central Highlands, the Kikuyu practised intensive agriculture on the rich volcanic soils. Their society was organised into mbari (clans) and riika (age sets), with decisions made by councils of elders rather than kings. The Luo of Nyanza and the Luhya of the west also had elder-led councils and rich oral traditions. Religion was woven into daily life: people worshipped God (for the Kikuyu, Ngai), honoured ancestors, and used ceremonies such as initiation to mark the passage from childhood to adulthood.",
              "These societies were not primitive or disorganised. They had systems of justice, land use, trade and leadership that had developed over centuries. Understanding them corrects the colonial myth that Kenya was an empty land waiting to be 'civilised' — the communities already had sophisticated cultures that Europeans would later disrupt.",
            ],
            keyFacts: [
              {
                title: "Swahili coast",
                statement:
                  "City-states like Mombasa and Malindi traded across the Indian Ocean and practised Islam.",
              },
              {
                title: "Mijikenda kayas",
                statement:
                  "Fortified settlements in the coastal hinterland that protected the community.",
              },
              {
                title: "Age sets",
                statement:
                  "Groups moving through life stages together; central to Kalenjin and Maasai society.",
              },
              {
                title: "No kings",
                statement:
                  "Most Kenyan societies were governed by councils of elders, not monarchs.",
              },
            ],
            workedExample: {
              problem:
"A community lives in the Rift Valley, herds large numbers of cattle and organises its young people into warrior age sets. Which two Kenyan communities does this best describe?",
              steps: [
                "Pastoralism and warrior age sets are hallmarks of the Maasai and Kalenjin.",
                "Both live in the Rift Valley and centred their economy on cattle.",
              ],
              answer: "The Maasai and the Kalenjin",
            },
            commonMistakes: [
              "Thinking all pre-colonial societies had kings — most were led by councils of elders",
              "Assuming Kenya had no trade before Europeans — the Swahili coast traded internationally for centuries",
              "Confusing a mbari (clan) with a riika (age set) in Kikuyu society",
              "Believing pre-colonial communities were primitive — they had complex political and social systems",
            ],
            realLifeLink:
              "The kaya forests of the Mijikenda are still protected as sacred sites today, and age-set naming systems remain part of Kalenjin and Maasai identity — living links to Kenya's pre-colonial past.",
            diagrams: [preColonialTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Age set",
              statement:
                "A group of people born around the same time who move through life stages together.",
            },
            {
              kind: "definition",
              title: "Council of elders",
              statement:
                "The group of senior, experienced men who made decisions in most Kenyan societies.",
            },
            {
              kind: "property",
              title: "Kaya",
              statement:
                "A fortified settlement built by the Mijikenda for defence and worship.",
            },
            {
              kind: "principle",
              title: "Adaptation",
              statement:
                "Each community's way of life was shaped by its environment — coast, highlands or Rift Valley.",
            },
          ],
          questions: [
            q1(
              "hist10a-prec-01",
              "foundation",
              "The Swahili city-states such as Mombasa, Malindi and Kilwa were mainly associated with:",
              mcq(
                [
                  "Dense inland forests",
                  "Long-distance Indian Ocean trade",
                  "Highland agriculture",
                  "Desert nomadism",
                ],
                1,
              ),
              "Long-distance Indian Ocean trade",
              ["The Swahili city-states traded with Arabia, India and China across the Indian Ocean.", "Recall the role of the coastal city-states."],
            ),
            q1(
              "hist10a-prec-02",
              "foundation",
              "Which Kenyan community built fortified settlements called kayas in the coastal hinterland?",
              mcq(
                [
                  "The Mijikenda",
                  "The Maasai",
                  "The Luo",
                  "The Turkana",
                ],
                0,
              ),
              "The Mijikenda",
              ["The Mijikenda built the fortified kaya settlements.", "Recall the coastal hinterland communities."],
            ),
            q1(
              "hist10a-prec-03",
              "foundation",
              "The Maasai mainly made their living by:",
              mcq(
                [
                  "Herding cattle and other livestock",
                  "Growing rice in river valleys",
                  "Mining iron ore",
                  "Building ocean-going dhows",
                ],
                0,
              ),
              "Herding cattle and other livestock",
              ["The Maasai were pastoralists who centred their economy on cattle.", "Recall the Maasai way of life."],
            ),
            q1(
              "hist10a-prec-04",
              "foundation",
              "Which community was famous for ironworking and for acting as middlemen between the coast and the interior?",
              mcq(
                [
                  "The Akamba",
                  "The Pokomo",
                  "The Giriama",
                  "The Samburu",
                ],
                0,
              ),
              "The Akamba",
              ["The Akamba were skilled ironworkers and traders linking coast and interior.", "Recall the Akamba's role."],
            ),
            q1(
              "hist10a-prec-05",
              "foundation",
              "In most pre-colonial Kenyan societies, important decisions were made by:",
              mcq(
                [
                  "Elected parliaments",
                  "Foreign missionaries",
                  "Councils of elders",
                  "Single kings",
                ],
                2,
              ),
              "Councils of elders",
              ["Most communities were governed by councils of elders, not kings.", "Recall the political organisation."],
            ),
            q1(
              "hist10a-prec-06",
              "foundation",
              "Among the Kikuyu, a clan or extended family group is called a:",
              mcq(
                [
                  "riika",
                  "mbari",
                  "kaya",
                  "muthaka",
                ],
                1,
              ),
              "mbari",
              ["A mbari is a Kikuyu clan; a riika is an age set.", "Distinguish clan from age set."],
            ),
            q1(
              "hist10a-prec-07",
              "foundation",
              "Circumcision ceremonies among many Kenyan communities marked the passage of a young person from:",
              mcq(
                [
                  "childhood to adulthood",
                  "war to peace",
                  "rural to urban life",
                  "slave to free status",
                ],
                0,
              ),
              "childhood to adulthood",
              ["Initiation, including circumcision, marked the transition to adulthood.", "Recall the role of initiation."],
            ),
            q1(
              "hist10a-prec-08",
              "foundation",
              "Which commodity was most sought by traders moving from the Kenyan interior to the coast before colonial rule?",
              mcq(
                [
                  "Coconut oil",
                  "Ivory",
                  "Printed cloth",
                  "Gunpowder",
                ],
                1,
              ),
              "Ivory",
              ["Ivory from elephant tusks was a major export to Arabia and Asia.", "Recall coastal trade goods."],
            ),
            q1(
              "hist10a-prec-09",
              "foundation",
              "For the Kikuyu, Ngai was understood as:",
              mcq(
                [
                  "A clan ancestor",
                  "The supreme creator God",
                  "A rain-making spirit only",
                  "A foreign god introduced by Arabs",
                ],
                1,
              ),
              "The supreme creator God",
              ["Ngai was the Kikuyu name for God, the creator.", "Recall Kikuyu religion."],
            ),
            q1(
              "hist10a-prec-10",
              "standard",
              "Explain two ways in which age-set organisation shaped life in pastoral societies such as the Maasai and Kalenjin.",
              mcq(
                [
                  "It created rival armies",
                  "It gave young men roles as warriors and taught them duties and discipline, while elders gained authority through seniority",
                  "It replaced all farming with herding",
                  "It abolished the council of elders",
                ],
                1,
              ),
              "Age sets organised labour, defence and leadership through life stages",
              ["Age sets assigned roles by stage of life.", "Warriors protected herds; senior sets advised elders."],
            ),
            q1(
              "hist10a-prec-11",
              "standard",
              "How did the political organisation of most pre-colonial Kenyan societies differ from that of European kingdoms?",
              mcq(
                [
                  "Kenyan societies had no leadership at all",
                  "Kenyan societies were led by councils of elders rather than hereditary kings",
                  "Kenyan societies were ruled by elected presidents",
                  "European kingdoms had no leaders",
                ],
                1,
              ),
              "Kenyan societies used elder councils instead of hereditary kings",
              ["Most Kenyan communities lacked kings.", "Elders made decisions through consensus."],
            ),
            bq({
              key: "hist10a-prec-12",
              difficulty: "standard",
              prompt:
                "State two roles played by the council of elders in pre-colonial Kenyan societies.",
              answer: text([
                "making decisions and settling disputes; preserving oral traditions and customs; allocating land and resources",
                "any two of: settling disputes, making community decisions, preserving traditions, allocating land",
              ]),
              finalAnswer:
                 "Two roles, e.g. settling disputes and making community decisions",
              steps: [
                ["Councils of elders were the main decision-making bodies.", "Identify the role of elders.", "B1"],
                ["Any two correct roles, e.g. settling disputes and making decisions.", "Award 1 mark per correct role.", "A1"],
                ["A second correct role such as preserving traditions or allocating land.", "Award 1 mark per correct role.", "A1"],
              ],
              notes: ["Accept any two reasonable roles of elder councils."],
            }),
            bq({
              key: "hist10a-prec-13",
              difficulty: "standard",
              prompt:
                "Give two ways in which the Swahili city-states of the Kenyan coast interacted with the outside world.",
              answer: text([
                "trading goods such as ivory, gold and slaves with Arabia, India and China; adopting Islam and building mosques; building dhows to sail the Indian Ocean",
                "any two of: Indian Ocean trade, Islam, dhows, foreign merchants",
              ]),
              finalAnswer:
                 "Two interactions, e.g. Indian Ocean trade and the spread of Islam",
              steps: [
                ["The city-states were ports on the Indian Ocean trade network.", "Recall coastal trade.", "B1"],
                ["First correct interaction, e.g. trading with Arabia, India and China.", "Award 1 mark.", "A1"],
                ["Second correct interaction, e.g. practising Islam or building dhows.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist10a-prec-14",
              "standard",
              "Most pre-colonial Kenyan communities practised subsistence agriculture or pastoralism mainly because:",
              mcq(
                [
                  "They had no contact with traders",
                  "They produced mainly to feed and clothe themselves rather than to sell for profit",
                  "The British forced them to farm",
                  "Land was too poor for any farming",
                ],
                1,
              ),
              "They produced mainly for their own needs, not for sale",
              ["Subsistence means producing enough to survive.", "Trade existed but most output was for home use."],
            ),
            bq({
              key: "hist10a-prec-15",
              difficulty: "standard",
              prompt:
                "Explain two ways in which religion shaped daily life in pre-colonial Kenyan societies.",
              answer: text([
                "people worshipped God such as Ngai and honoured ancestors, which guided moral behaviour; religious ceremonies marked life events such as birth, initiation and death and unified the community",
                "ancestor worship and ceremonies shaped morals and marked life stages",
              ]),
              finalAnswer:
                 "Religion guided morals and ceremonies that marked life events and united the community",
              steps: [
                ["Belief in God and ancestors shaped moral conduct.", "Explain the belief system.", "M1"],
                ["Ceremonies marked birth, initiation and death, uniting the community.", "Explain social function.", "A1"],
                ["Any other valid point such as sacred sites or priestly roles.", "Accept valid religious-social links.", "A1"],
              ],
              notes: ["Award marks for any clear explanation of religion's social role."],
            }),
            q1(
              "hist10a-prec-16",
              "advanced",
              "Analyse why the spread of iron technology was important to the development of pre-colonial Kenyan communities.",
              mcq(
                [
                  "It ended all trade with the coast",
                  "Iron tools and weapons improved farming, hunting and defence, enabling larger and more organised communities",
                  "It made stone tools completely useless",
                  "It forced communities to abandon agriculture",
                ],
                1,
              ),
              "Iron improved farming, hunting and defence, enabling larger communities",
              ["Iron tools were stronger than stone or bronze.", "Better tools meant more food and security, supporting larger societies."],
            ),
            bq({
              key: "hist10a-prec-17",
              difficulty: "advanced",
              prompt:
                "Discuss how geography influenced the way of life of the Maasai and the Kikuyu in pre-colonial Kenya.",
              answer: text([
                "the Maasai lived in the dry Rift Valley, so they became pastoralists herding cattle and organised around warrior age sets; the Kikuyu lived in the fertile Central Highlands, so they practised intensive agriculture, divided land among mbari clans and organised around riika age sets",
                "dry Rift Valley → Maasai pastoralism; fertile highlands → Kikuyu farming",
              ]),
              finalAnswer:
                 "Geography shaped livelihoods: Maasai pastoralism in the dry Rift Valley, Kikuyu agriculture in the fertile highlands",
              steps: [
                ["Link environment to livelihood: dry Rift Valley suited cattle herding.", "Geography-livelihood link.", "M1"],
                ["Fertile volcanic soils of the highlands suited intensive farming.", "Geography-livelihood link.", "M1"],
                ["Conclude that each community's institutions adapted to its environment.", "Synthesis of both cases.", "A1"],
              ],
              notes: ["Accept any answer that clearly links physical environment to way of life."],
            }),
            bq({
              key: "hist10a-prec-18",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that pre-colonial Kenyan societies had no political organisation.",
              answer: text([
                "the claim is false: Kenyan societies had organised political systems based on councils of elders, age sets, clan structures and customary laws; leadership was not by kings but decisions on disputes, land, war and rituals were made collectively by elders, showing clear political organisation",
                "false — elder councils, age sets and customary law show organised political systems",
              ]),
              finalAnswer:
                 "The claim is false; elder councils, age sets and customary law prove political organisation existed",
              steps: [
                ["State that the claim is false.", "Judgement.", "B1"],
                ["Give evidence: councils of elders, age sets, clan structures.", "Evidence.", "A1"],
                ["Explain that leadership differed from kingship but was still organised.", "Reasoned evaluation.", "A1"],
              ],
            }),
            q1(
              "hist10a-prec-19",
              "advanced",
              "A group lived in fortified kaya settlements, practised ancestor worship and spoke a Bantu language. Which community does this best describe?",
              mcq(
                [
                  "The Turkana",
                  "The Mijikenda",
                  "The Maasai",
                  "The Somali",
                ],
                1,
              ),
              "The Mijikenda",
              ["Kaya settlements are the signature of the Mijikenda.", "Match the clue to the community."],
            ),
            bq({
              key: "hist10a-prec-20",
              difficulty: "advanced",
              prompt:
                "Explain how oral tradition served as the main means of preserving history and knowledge in pre-colonial Kenyan societies.",
              answer: text([
                "societies without writing passed knowledge through stories, proverbs, songs, poems and rituals told by elders; these oral traditions preserved history, laws, customs and values across generations and gave communities a shared identity and sense of continuity",
                "stories, proverbs and songs passed down by elders preserved history, laws and values",
              ]),
              finalAnswer:
                 "Oral tradition — stories, proverbs, songs and rituals — preserved history, laws and values across generations",
              steps: [
                ["State that most societies had no writing system.", "Context.", "B1"],
                ["Explain the channels: stories, proverbs, songs, rituals told by elders.", "Method.", "M1"],
                ["Explain the function: preserving history, laws, customs and identity.", "Function.", "A1"],
              ],
            }),
            q1(
              "hist10a-prec-21",
              "foundation",
              "Which pair correctly matches a community to its main economic activity?",
              mcq(
                [
                  "Kalenjin — deep-sea fishing",
                  "Akamba — ironworking and trade",
                  "Mijikenda — cattle raiding only",
                  "Swahili — terrace rice farming",
                ],
                1,
              ),
              "Akamba — ironworking and trade",
              ["The Akamba were renowned ironworkers and middlemen traders.", "Recall community livelihoods."],
            ),
            q1(
              "hist10a-prec-22",
              "standard",
              "Which statement about pre-colonial Kenyan religion is correct?",
              mcq(
                [
                  "People worshipped only one god and rejected all ancestors",
                  "People honoured ancestors and performed ceremonies alongside belief in a supreme God",
                  "Religion played no role in community life",
                  "Only the coast practised any religion",
                ],
                1,
              ),
              "Ancestor honouring and ceremonies existed alongside belief in a supreme God",
              ["Pre-colonial religion combined belief in God with ancestor veneration.", "Recall religious practice."],
            ),
            q1(
              "hist10a-prec-23",
              "standard",
              "Why did the coastal city-states build dhows?",
              mcq(
                [
                  "To fish for the royal family only",
                  "To sail the Indian Ocean and carry trade goods",
                  "To defend against inland kingdoms",
                  "To transport slaves to Europe",
                ],
                1,
              ),
              "To sail the Indian Ocean carrying trade goods",
              ["Dhows were the sailing ships of the Indian Ocean trade.", "Recall coastal technology."],
            ),
          ],
        }),

        /* ============================================================ */
        /* Concept 2: Struggle for independence in Kenya                */
        /* ============================================================ */
        makeConcept({
          slug: "struggle-for-independence-kenya",
          title: "The struggle for independence in Kenya",
          summary:
            "Trace how Kenyans resisted colonial rule through early protests, trade unionism, the Mau Mau uprising and constitutional conferences to win Uhuru in 1963.",
          lesson: {
            objectives: [
              "Identify the grievances that fuelled resistance to colonial rule",
              "Describe the role of early political organisations and leaders",
              "Explain the contribution of the Mau Mau uprising and the Lancaster conferences to independence",
            ],
            explanation: [
              "Colonial rule brought deep grievances. The British took over fertile land for white settlers in the White Highlands, forced Africans to carry the kipande pass, imposed heavy taxes such as the hut tax, and used forced labour. Africans lost land, livestock and freedom, and resentment grew steadily.",
              "Resistance began peacefully. The East African Association (founded 1919) and its successor the Kikuyu Central Association (1924) campaigned for African rights; Harry Thuku led protests in Nairobi. In 1944 these efforts merged into the Kenya African Union (KAU), led by Jomo Kenyatta, which demanded independence. Trade unions also organised African workers.",
              "When peaceful protest failed, armed struggle erupted. In 1952 the Mau Mau movement — the Kenya Land and Freedom Army — attacked white settlers and loyalist Africans; Dedan Kimathi became its most famous leader. The British declared a state of emergency, detained thousands in camps such as Hola, and fought a brutal war. By the late 1950s the cost of the conflict forced Britain to negotiate: the Lancaster House conferences of 1960 and 1962 agreed majority rule.",
              "On 12 December 1963 Kenya became independent, with Jomo Kenyatta as Prime Minister and Mzee Jaramogi Oginga Odinga as Vice-President. Independence was won by a combination of political organisation, international pressure and armed resistance — a legacy Kenyans honour every year as Mashujaa Day.",
            ],
            keyFacts: [
              {
                title: "Grievances",
                statement:
                  "Land alienation, kipande pass, hut tax and forced labour fuelled resistance.",
              },
              {
                title: "KCA 1924",
                statement:
                  "Kikuyu Central Association campaigned for African political rights.",
              },
              {
                title: "Mau Mau 1952",
                statement:
                  "Armed struggle by the Kenya Land and Freedom Army; Dedan Kimathi a key leader.",
              },
              {
                title: "Independence",
                statement:
                  "Kenya became independent on 12 December 1963 with Jomo Kenyatta as leader.",
              },
            ],
            workedExample: {
              problem:
"A Kenyan carried a metal pass called a kipande, paid hut tax and had lost family land to white settlers. Which three colonial grievances does this person experience?",
              steps: [
                "The kipande pass restricted African movement — a political grievance.",
                "The hut tax was a heavy financial burden.",
                "Loss of land to settlers was the deepest grievance of all.",
              ],
              answer:
                "The kipande pass, the hut tax and land alienation",
            },
            commonMistakes: [
              "Thinking independence came only through negotiation — armed struggle (Mau Mau) played a major role",
              "Confusing KCA (1924) with KAU (1944) — KAU was the broader national party",
              "Believing Jomo Kenyatta led the Mau Mau fighters — he was a political leader imprisoned by the British, not a Mau Mau commander",
              "Giving the wrong date — independence was 12 December 1963, not 1964",
            ],
            realLifeLink:
              "Kenya marks Mashujaa Day on 20 October to honour those who fought for freedom, and Dedan Kimathi's execution in 1957 is remembered as a symbol of the armed struggle.",
            diagrams: [independenceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Kipande",
              statement:
                "A metal pass Africans had to carry, restricting their movement and employment.",
            },
            {
              kind: "definition",
              title: "Land alienation",
              statement:
                "The taking of African land, especially for the White Highlands.",
            },
            {
              kind: "property",
              title: "KAU",
              statement:
                "Kenya African Union (1944) — the nationalist party led by Jomo Kenyatta.",
            },
            {
              kind: "law",
              title: "Lancaster House",
              statement:
                "Conferences in 1960 and 1962 that agreed the framework for Kenyan independence.",
            },
          ],
          questions: [
            q1(
              "hist10a-indep-01",
              "foundation",
              "Which of the following was NOT a grievance against colonial rule in Kenya?",
              mcq(
                [
                  "Loss of land to white settlers",
                  "The kipande pass system",
                  "The provision of free education for all Africans",
                  "Heavy taxes such as the hut tax",
                ],
                2,
              ),
              "Free education for all Africans",
              ["Free universal education was not provided under colonial rule; the other three were real grievances.", "Recall colonial policies."],
            ),
            q1(
              "hist10a-indep-02",
              "foundation",
              "The metal pass that Africans were forced to carry under colonial rule was called the:",
              mcq(
                [
                  "kipande",
                  "jambazi",
                  "baraza",
                  "shuka",
                ],
                0,
              ),
              "kipande",
              ["The kipande was the identity pass required of African men.", "Recall the pass system."],
            ),
            q1(
              "hist10a-indep-03",
              "foundation",
              "The White Highlands were areas of fertile land set aside mainly for:",
              mcq(
                [
                  "African subsistence farmers",
                  "White settlers",
                  "Indian traders only",
                  "Government forest reserves",
                ],
                1,
              ),
              "White settlers",
              ["The White Highlands were reserved for European settlers.", "Recall land policy."],
            ),
            q1(
              "hist10a-indep-04",
              "foundation",
              "Which organisation, founded in 1924, campaigned for African political rights in central Kenya?",
              mcq(
                [
                  "The Kenya African Union",
                  "The East African Association",
                  "The Kikuyu Central Association",
                  "The Mau Mau movement",
                ],
                2,
              ),
              "The Kikuyu Central Association",
              ["KCA was founded in 1924; KAU came later in 1944.", "Match organisation to date."],
            ),
            q1(
              "hist10a-indep-05",
              "foundation",
              "Who led the Kenya African Union (KAU) from 1944 and became Kenya's first Prime Minister at independence?",
              mcq(
                [
                  "Dedan Kimathi",
                  "Jaramogi Oginga Odinga",
                  "Jomo Kenyatta",
                  "Tom Mboya",
                ],
                2,
              ),
              "Jomo Kenyatta",
              ["Jomo Kenyatta led KAU and became PM in 1963.", "Recall the nationalist leader."],
            ),
            q1(
              "hist10a-indep-06",
              "foundation",
              "The Mau Mau uprising began in:",
              mcq(
                [
                  "1919",
                  "1924",
                  "1944",
                  "1952",
                ],
                3,
              ),
              "1952",
              ["The armed struggle erupted in 1952, triggering the state of emergency.", "Recall the Mau Mau date."],
            ),
            q1(
              "hist10a-indep-07",
              "foundation",
              "Kenya became independent on:",
              mcq(
                [
                  "12 December 1963",
                  "1 January 1964",
                  "20 October 1963",
                  "12 December 1960",
                ],
                0,
              ),
              "12 December 1963",
              ["Independence was achieved on 12 December 1963.", "Recall the independence date."],
            ),
            q1(
              "hist10a-indep-08",
              "foundation",
              "Dedan Kimathi is remembered as a key leader of:",
              mcq(
                [
                  "The East African Association",
                  "The Mau Mau armed struggle",
                  "The Lancaster House talks",
                  "The colonial administration",
                ],
                1,
              ),
              "The Mau Mau armed struggle",
              ["Dedan Kimathi was the most famous Mau Mau commander.", "Recall the armed struggle."],
            ),
            q1(
              "hist10a-indep-09",
              "foundation",
              "The Lancaster House conferences that prepared Kenya for independence were held in:",
              mcq(
                [
                  "1919 and 1924",
                  "1960 and 1962",
                  "1952 and 1954",
                  "1978 and 1982",
                ],
                1,
              ),
              "1960 and 1962",
              ["The Lancaster conferences of 1960 and 1962 agreed majority rule.", "Recall the constitutional conferences."],
            ),
            q1(
              "hist10a-indep-10",
              "standard",
              "Explain two reasons why Africans resisted colonial rule in Kenya.",
              mcq(
                [
                  "They wanted the British to stay forever",
                  "They lost land to settlers and suffered passes, taxes and forced labour",
                  "They opposed the introduction of Christianity only",
                  "They wanted Kenya to join South Africa",
                ],
                1,
              ),
              "Land loss, the kipande, heavy taxes and forced labour",
              ["Land alienation was the deepest grievance.", "Passes, taxes and forced labour added to it."],
            ),
            bq({
              key: "hist10a-indep-11",
              difficulty: "standard",
              prompt:
                "State two achievements of the early African political organisations such as KCA and KAU.",
              answer: text([
                "they campaigned for African political rights and representation; they united Africans across communities to demand self-government and later independence",
                "any two of: campaigned for rights, united Africans, demanded self-government, prepared the way for independence",
              ]),
              finalAnswer:
                 "Two achievements, e.g. campaigning for rights and uniting Africans for self-government",
              steps: [
                ["Early organisations were the voice of African grievances.", "Context.", "B1"],
                ["First achievement, e.g. campaigning for political rights.", "Award 1 mark.", "A1"],
                ["Second achievement, e.g. uniting Africans or demanding self-government.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist10a-indep-12",
              "standard",
              "Why did the Mau Mau movement turn to armed struggle after 1952?",
              mcq(
                [
                  "Because peaceful protests had won all their demands",
                  "Because peaceful protest had failed and land hunger and repression left many feeling they had no choice",
                  "Because Britain asked them to fight",
                  "Because the United Nations ordered it",
                ],
                1,
              ),
              "Peaceful protest had failed and land hunger plus repression pushed them to arms",
              ["By 1952 moderate protest seemed exhausted.", "Land loss and repression drove the uprising."],
            ),
            bq({
              key: "hist10a-indep-13",
              difficulty: "standard",
              prompt:
                "Explain two ways in which the Mau Mau uprising contributed to Kenya's independence.",
              answer: text([
                "it showed Britain that colonial rule could not continue without huge military and financial cost, forcing negotiations; it proved Africans were prepared to fight for their land and freedom, strengthening the nationalist cause",
                "it made continued colonial rule too costly and proved the depth of African resistance",
              ]),
              finalAnswer:
                 "Mau Mau made continued colonial rule too costly and proved African determination to be free",
              steps: [
                ["State the military and financial pressure on Britain.", "Strategic effect.", "M1"],
                ["State the demonstration of African resolve.", "Political effect.", "A1"],
                ["Link to the Lancaster negotiations and 1963 independence.", "Conclusion.", "A1"],
              ],
              notes: ["Accept answers linking Mau Mau to both pressure and resolve."],
            }),
            q1(
              "hist10a-indep-14",
              "standard",
              "Which was a result of the Lancaster House conferences?",
              mcq(
                [
                  "Immediate British withdrawal in 1952",
                  "An agreement on the framework for majority rule and eventual independence",
                  "The arrest of Jomo Kenyatta",
                  "The creation of the White Highlands",
                ],
                1,
              ),
              "Agreement on majority rule and the road to independence",
              ["Lancaster House (1960, 1962) set the timetable for Uhuru.", "Recall the outcome."],
            ),
            bq({
              key: "hist10a-indep-15",
              difficulty: "standard",
              prompt:
                "Give two reasons why Kenya's independence is celebrated as a national achievement.",
              answer: text([
                "it ended colonial rule and gave Kenyans self-government; it was won through the sacrifice of many fighters and leaders such as the Mau Mau and Dedan Kimathi",
                "self-rule achieved and the sacrifices of freedom fighters honoured",
              ]),
              finalAnswer:
                 "Independence brought self-rule and honoured the sacrifices of the freedom fighters",
              steps: [
                ["Identify self-government as the achievement.", "Political outcome.", "A1"],
                ["Identify honouring of sacrifices (Mau Mau, leaders) as the second reason.", "Social meaning.", "A1"],
              ],
            }),
            q1(
              "hist10a-indep-16",
              "advanced",
              "Analyse how the combination of peaceful protest and armed struggle contributed to Kenyan independence.",
              mcq(
                [
                  "Only armed struggle mattered; protest was useless",
                  "Peaceful organisations built national unity and legitimacy while armed struggle applied pressure Britain could not ignore; together they forced negotiations",
                  "Only peaceful protest mattered; the Mau Mau weakened the cause",
                  "Independence came entirely from foreign countries",
                ],
                1,
              ),
              "Protest built unity and legitimacy; armed struggle added pressure — together they forced independence",
              ["KCA/KAU created a national movement.", "Mau Mau made rule too costly."],
            ),
            bq({
              key: "hist10a-indep-17",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of Jomo Kenyatta's imprisonment and later release for the independence struggle.",
              answer: text([
                "Kenyatta's arrest by the British in 1952 made him a symbol of the nationalist cause and united different communities behind KAU; his release in 1961 and election as Prime Minister in 1963 showed that peaceful politics could now achieve what arms alone could not, bridging the armed and constitutional roads to Uhuru",
                "his imprisonment made him a national symbol; release led to premiership through constitutional politics",
              ]),
              finalAnswer:
                 "Kenyatta's imprisonment made him a symbol of resistance; his release and premiership completed the constitutional path to independence",
              steps: [
                ["Explain the symbolic effect of the 1952 arrest.", "Symbolism.", "M1"],
                ["Explain how release and election bridged armed and constitutional struggle.", "Political significance.", "A1"],
                ["Link to his becoming Prime Minister at Uhuru.", "Conclusion.", "A1"],
              ],
            }),
            q1(
              "hist10a-indep-18",
              "advanced",
              "To what extent was the Mau Mau uprising the main cause of Kenyan independence?",
              mcq(
                [
                  "It was the only cause — nothing else mattered",
                  "It was a major cause but worked alongside nationalist politics, international pressure and British war-weariness",
                  "It had no effect on independence",
                  "It caused Kenya to remain a colony longer",
                ],
                1,
              ),
              "A major cause working alongside political organisation, international pressure and British war-weariness",
              ["Armed struggle mattered greatly.", "But it combined with KAU, Lancaster and world opinion."],
            ),
            bq({
              key: "hist10a-indep-19",
              difficulty: "advanced",
              prompt:
                "Explain how colonial economic policies created the grievances that fuelled the independence struggle.",
              answer: text([
                "the colonial economy was built for British benefit: land was taken for settlers and cash crops, Africans were paid low wages for labour on European farms, taxes such as the hut tax were imposed, and passes like the kipande restricted movement; together these policies created deep economic and political resentment that drove both protest and armed struggle",
                "land alienation, low wages, taxes and the kipande created economic and political resentment",
              ]),
              finalAnswer:
                 "Colonial economic policies — land alienation, low wages, taxes and the kipande — created the grievances behind the struggle",
              steps: [
                ["Land alienation and cash-crop economy for settlers.", "Economic grievance.", "M1"],
                ["Taxes, low wages and the kipande restricted African life.", "Further grievances.", "M1"],
                ["Link the grievances to protest movements and Mau Mau.", "Conclusion.", "A1"],
              ],
            }),
            q1(
              "hist10a-indep-20",
              "foundation",
              "The state of emergency declared in Kenya in 1952 was a response to:",
              mcq(
                [
                  "The formation of KAU",
                  "The Mau Mau uprising",
                  "The Lancaster conferences",
                  "The Berlin Conference",
                ],
                1,
              ),
              "The Mau Mau uprising",
              ["Britain declared emergency to crush Mau Mau.", "Recall the 1952 emergency."],
            ),
            q1(
              "hist10a-indep-21",
              "standard",
              "Which pair correctly matches an organisation to its year of formation?",
              mcq(
                [
                  "KAU — 1924",
                  "KCA — 1944",
                  "East African Association — 1919",
                  "Mau Mau — 1963",
                ],
                2,
              ),
              "East African Association — 1919",
              ["EAA 1919, KCA 1924, KAU 1944 — the others are mismatched.", "Match dates to organisations."],
            ),
            bq({
              key: "hist10a-indep-22",
              difficulty: "standard",
              prompt:
                "State two ways in which the British government tried to defeat the Mau Mau movement.",
              answer: text([
                "declaring a state of emergency and detaining thousands in camps such as Hola; using military force against the fighters and their supporters",
                "emergency rule, detention camps, and military operations",
              ]),
              finalAnswer:
                 "Two methods, e.g. the state of emergency with detention camps and military operations",
              steps: [
                ["Recall the emergency and detention camps such as Hola.", "Method one.", "A1"],
                ["Recall military operations against the fighters.", "Method two.", "A1"],
              ],
            }),
            q1(
              "hist10a-indep-23",
              "advanced",
              "Assess the view that the Lancaster House conferences alone delivered Kenya's independence.",
              mcq(
                [
                  "The conferences were the only factor that mattered",
                  "They were the decisive constitutional step, but only became possible because of years of African resistance, including armed struggle",
                  "The conferences had nothing to do with independence",
                  "Independence was decided entirely at Berlin in 1885",
                ],
                1,
              ),
              "Lancaster House was decisive but rested on years of African resistance",
              ["The conferences set the framework.", "They were enabled by KAU, Mau Mau and world opinion."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "post-independence-kenya-and-world-wars",
      title: "Post-independence Kenya and the World Wars",
      description:
        "Examine Kenya after 1963 — the Kenyatta and Moi eras, devolution and the 2010 Constitution — and the causes and consequences of the two world wars and the Cold War.",
      concepts: [
        /* ============================================================ */
        /* Concept 3: Post-independence Kenya                           */
        /* ============================================================ */
        makeConcept({
          slug: "post-independence-kenya",
          title: "Post-independence Kenya",
          summary:
            "Describe Kenya's development after 1963 — the Kenyatta era, one-party rule, Moi's Nyayo period, multiparty revival and the devolution created by the 2010 Constitution.",
          lesson: {
            objectives: [
              "Outline major developments in Kenya from independence to the present",
              "Explain the shift to one-party rule and the return of multiparty democracy",
              "Describe devolution and the 2010 Constitution",
            ],
            explanation: [
              "At independence in 1963 Kenya inherited a colonial economy and deep inequalities. Under Jomo Kenyatta (1963-1978), the government pursued economic growth through Sessional Paper No. 10 of 1965, which outlined African socialism — private enterprise combined with government planning. Education expanded rapidly, harambee (self-help) projects built schools and clinics, and the economy grew, though land and wealth remained unevenly distributed.",
              "In 1969 Kenya became a de facto one-party state under KANU. When Kenyatta died in 1978, Daniel arap Moi succeeded him and ruled until 2002. His 'Nyayo' era saw an attempted coup in 1982, continued one-party rule and growing demands for democracy. In 1991, under internal and international pressure, multiparty politics was reintroduced, leading to competitive elections in 1992 and 1997.",
              "In 2002 Mwai Kibaki won a landmark election ending KANU's 39-year rule. The disputed 2007 election triggered post-election violence, which led to the 2010 Constitution — Kenya's most progressive charter. It created a devolved system of 47 counties with elected governors, strengthened the Bill of Rights, and established a reformed Independent Electoral and Boundaries Commission (IEBC). Since then Uhuru Kenyatta (2013-2022) and William Ruto (from 2022) have governed under the new constitution.",
            ],
            keyFacts: [
              {
                title: "Kenyatta era 1963-78",
                statement:
                  "Economic growth, education expansion and harambee; one-party state from 1969.",
              },
              {
                title: "Moi era 1978-2002",
                statement:
                  "Nyayo rule, 1982 coup attempt, multiparty restored in 1991.",
              },
              {
                title: "2002 and beyond",
                statement:
                  "Kibaki ended KANU rule; 2010 Constitution created devolution.",
              },
              {
                title: "Devolution",
                statement:
                  "47 counties with elected governors deliver services closer to citizens.",
              },
            ],
            workedExample: {
              problem:
"A county in Kenya receives a budget from national government and is led by an elected governor who provides local services such as markets and dispensaries. Which constitutional innovation does this describe?",
              steps: [
                "The 2010 Constitution devolved power to county governments.",
                "Kenya has 47 counties, each with an elected governor.",
              ],
              answer: "Devolution of power to county governments",
            },
            commonMistakes: [
              "Confusing Kenyatta (first president, 1963-78) with Uhuru Kenyatta (president 2013-22)",
              "Thinking Kenya has always been multiparty — it was effectively one-party from 1969 to 1991",
              "Forgetting the 2010 Constitution created counties — devolution began in 2013",
              "Thinking harambee means government funding — it means community self-help",
            ],
            realLifeLink:
              "Your county government — with its governor, senator and members of county assembly — is a direct product of the 2010 Constitution's devolution, bringing services and decision-making closer to where you live.",
            diagrams: [governmentTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Harambee",
              statement:
                "Swahili for 'pull together' — community self-help projects.",
            },
            {
              kind: "property",
              title: "Sessional Paper No. 10 of 1965",
              statement:
                "Kenya's blueprint for African socialism and planned economic growth.",
            },
            {
              kind: "law",
              title: "2010 Constitution",
              statement:
                "Kenya's supreme law; introduced devolution, the Bill of Rights and the IEBC.",
            },
            {
              kind: "definition",
              title: "Devolution",
              statement:
                "Transfer of powers and resources from national to county governments.",
            },
          ],
          questions: [
            q1(
              "hist10a-post-01",
              "foundation",
              "Who was Kenya's first President after independence in 1963?",
              mcq(
                [
                  "Daniel arap Moi",
                  "Mwai Kibaki",
                  "Jomo Kenyatta",
                  "Uhuru Kenyatta",
                ],
                2,
              ),
              "Jomo Kenyatta",
              ["Jomo Kenyatta served as Prime Minister then President from 1964.", "Recall the first president."],
            ),
            q1(
              "hist10a-post-02",
              "foundation",
              "Harambee projects in Kenya refer to:",
              mcq(
                [
                  "Government-funded stadiums",
                  "Community self-help initiatives such as building schools and clinics",
                  "Foreign aid programmes",
                  "Political party rallies",
                ],
                1,
              ),
              "Community self-help initiatives",
              ["Harambee means 'pull together' — citizens contributing to community projects.", "Recall the meaning of harambee."],
            ),
            q1(
              "hist10a-post-03",
              "foundation",
              "Kenya became effectively a one-party state in:",
              mcq(
                [
                  "1963",
                  "1969",
                  "1991",
                  "2010",
                ],
                1,
              ),
              "1969",
              ["KANU dominance became a de facto one-party state from 1969.", "Recall the one-party period."],
            ),
            q1(
              "hist10a-post-04",
              "foundation",
              "Multiparty politics was reintroduced in Kenya in:",
              mcq(
                [
                  "1963",
                  "1978",
                  "1991",
                  "2002",
                ],
                2,
              ),
              "1991",
              ["Pressure forced the government to allow multiparty politics in 1991.", "Recall the return of multiparty democracy."],
            ),
            q1(
              "hist10a-post-05",
              "foundation",
              "The 2010 Constitution of Kenya introduced:",
              mcq(
                [
                  "A return to colonial rule",
                  "Devolution through 47 counties and a strengthened Bill of Rights",
                  "The abolition of all courts",
                  "A single national language",
                ],
                1,
              ),
              "Devolution through 47 counties and a strengthened Bill of Rights",
              ["The 2010 Constitution created counties and expanded rights.", "Recall the constitution's innovations."],
            ),
            q1(
              "hist10a-post-06",
              "foundation",
              "How many county governments does Kenya have under the 2010 Constitution?",
              mcq(
                [
                  "8",
                  "25",
                  "34",
                  "47",
                ],
                3,
              ),
              "47",
              ["Kenya is devolved into 47 counties.", "Recall the number of counties."],
            ),
            q1(
              "hist10a-post-07",
              "foundation",
              "The 'Nyayo' era of Kenyan politics is associated with:",
              mcq(
                [
                  "Jomo Kenyatta",
                  "Daniel arap Moi",
                  "Mwai Kibaki",
                  "Jaramogi Odinga",
                ],
                1,
              ),
              "Daniel arap Moi",
              ["Nyayo ('footsteps') was Moi's era, 1978-2002.", "Recall the Moi period."],
            ),
            q1(
              "hist10a-post-08",
              "foundation",
              "The disputed 2007 election in Kenya led to:",
              mcq(
                [
                  "Immediate economic growth",
                  "Post-election violence and a push for constitutional reform",
                  "The reintroduction of colonial laws",
                  "A return to one-party rule",
                ],
                1,
              ),
              "Post-election violence and constitutional reform",
              ["2007-08 violence led to the 2010 Constitution.", "Recall the post-election crisis."],
            ),
            q1(
              "hist10a-post-09",
              "foundation",
              "Which document guides Kenya's economic and social development vision to the year 2030?",
              mcq(
                [
                  "Sessional Paper No. 10 of 1965",
                  "The Lancaster House Agreement",
                  "Vision 2030",
                  "The Berlin Act",
                ],
                2,
              ),
              "Vision 2030",
              ["Vision 2030 is Kenya's long-term development blueprint.", "Recall national development plans."],
            ),
            q1(
              "hist10a-post-10",
              "standard",
              "Explain two ways in which the Kenyatta era (1963-1978) developed Kenya after independence.",
              mcq(
                [
                  "It ended all education and healthcare",
                  "It expanded education, built infrastructure and pursued economic growth through African socialism and harambee",
                  "It restored British colonial rule",
                  "It abolished all taxes immediately",
                ],
                1,
              ),
              "Education expansion, infrastructure and planned economic growth via harambee",
              ["Sessional Paper No. 10 guided growth.", "Harambee and school-building raised living standards."],
            ),
            bq({
              key: "hist10a-post-11",
              difficulty: "standard",
              prompt:
                "State two challenges Kenya faced during the one-party era (1969-1991).",
              answer: text([
                "suppression of political opposition and demands for democracy; corruption and inequality in access to land and wealth",
                "authoritarian rule and economic inequality",
              ]),
              finalAnswer:
                 "Two challenges, e.g. suppression of opposition and land/wealth inequality",
              steps: [
                ["One-party rule limited political freedoms and opposition.", "Political challenge.", "A1"],
                ["Inequality in land and wealth persisted despite growth.", "Economic challenge.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-12",
              "standard",
              "Why was the reintroduction of multiparty politics in 1991 significant?",
              mcq(
                [
                  "It ended all elections forever",
                  "It restored citizens' right to choose between parties after decades of one-party rule",
                  "It made Kenya a colony again",
                  "It abolished the presidency",
                ],
                1,
              ),
              "It restored choice and competition after decades of one-party rule",
              ["1991 opened the door to competitive elections in 1992 and 1997.", "Recall the significance."],
            ),
            bq({
              key: "hist10a-post-13",
              difficulty: "standard",
              prompt:
                "Explain two ways in which the 2010 Constitution changed how Kenya is governed.",
              answer: text([
                "it devolved power to 47 county governments with elected governors; it strengthened the Bill of Rights, created an independent IEBC and made the Constitution the supreme law",
                "devolution to counties and a stronger Bill of Rights with reformed institutions",
              ]),
              finalAnswer:
                 "Devolution to 47 counties and a strengthened Bill of Rights with reformed institutions",
              steps: [
                ["Devolution: 47 counties with elected governors.", "First change.", "A1"],
                ["Bill of Rights, IEBC and supremacy of the Constitution.", "Second change.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-14",
              "standard",
              "Which sequence correctly orders these Kenyan leaders?",
              mcq(
                [
                  "Moi, Kenyatta, Kibaki",
                  "Kenyatta, Moi, Kibaki",
                  "Kibaki, Kenyatta, Moi",
                  "Odinga, Kenyatta, Kibaki",
                ],
                1,
              ),
              "Kenyatta, Moi, Kibaki",
              ["Kenyatta (1963-78), Moi (1978-2002), Kibaki (2002-2010).", "Recall the succession."],
            ),
            bq({
              key: "hist10a-post-15",
              difficulty: "standard",
              prompt:
                "Give two reasons why the 2007-2008 post-election violence was a turning point in Kenyan history.",
              answer: text([
                "it shocked the nation and the world, exposing how fragile peace was; it pushed citizens and leaders to agree on reforms that produced the 2010 Constitution",
                "exposed fragility of peace and led directly to constitutional reform",
              ]),
              finalAnswer:
                 "The violence exposed Kenya's fragility and led to the 2010 Constitution reforms",
              steps: [
                ["The violence revealed deep divisions and weakened trust in elections.", "Impact.", "A1"],
                ["It produced the reform agenda behind the 2010 Constitution.", "Consequence.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-16",
              "advanced",
              "Evaluate the claim that Kenya's first decade of independence delivered shared prosperity to all citizens.",
              mcq(
                [
                  "The claim is fully correct — everyone benefited equally",
                  "Economic growth and education expansion were real, but land and wealth remained concentrated among a few, so prosperity was uneven",
                  "The economy collapsed completely in 1963",
                  "Kenya had no growth at all before 2002",
                ],
                1,
              ),
              "Growth was real but uneven — land and wealth stayed concentrated",
              ["GDP grew and schools expanded.", "But inequality in land and income persisted."],
            ),
            bq({
              key: "hist10a-post-16b",
              difficulty: "advanced",
              prompt:
                "Discuss how Kenya's transition from one-party rule to multiparty democracy changed the nature of politics after 1991.",
              answer: text([
                "the 1991 reforms allowed opposition parties to compete openly, ending KANU's monopoly; elections in 1992 and 1997 were competitive though flawed, culminating in Kibaki's 2002 victory that ended 39 years of KANU rule and normalising alternation of power",
                "multiparty politics ended KANU's monopoly, leading to competitive elections and the 2002 change of government",
              ]),
              finalAnswer:
                 "Multiparty rule broke KANU's monopoly and opened the way to competitive elections and the 2002 transition",
              steps: [
                ["1991 reforms legalised opposition parties.", "Reform.", "M1"],
                ["Competitive elections 1992/1997 and Kibaki's 2002 victory ended KANU dominance.", "Outcome.", "A1"],
                ["Note remaining challenges such as electoral disputes.", "Nuanced assessment.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-17",
              "advanced",
              "Analyse why devolution was introduced by the 2010 Constitution.",
              mcq(
                [
                  "To give foreign powers control of counties",
                  "To bring decision-making and services closer to citizens, reduce ethnic competition for national power and improve accountability",
                  "To abolish the national government",
                  "To increase the president's powers",
                ],
                1,
              ),
              "Devolution brings power closer to citizens, reduces ethnic rivalry and improves accountability",
              ["Post-2007 reforms sought to share power.", "Counties deliver services locally."],
            ),
            bq({
              key: "hist10a-post-18",
              difficulty: "advanced",
              prompt:
                "Compare the governing style of the Kenyatta era with that of the Moi era.",
              answer: text([
                "the Kenyatta era (1963-78) emphasised economic growth, education and harambee self-help under a dominant-party system; the Moi era (1978-2002) stressed order and loyalty through Nyayo, survived an attempted coup in 1982, and faced growing demands that led to multiparty politics in 1991",
                "Kenyatta: growth, education, harambee; Moi: order, Nyayo, one-party persistence until 1991",
              ]),
              finalAnswer:
                 "Kenyatta emphasised growth and development; Moi emphasised order and loyalty amid one-party pressure until 1991",
              steps: [
                ["Describe Kenyatta-era priorities.", "First era.", "M1"],
                ["Describe Moi-era priorities and the 1982 coup context.", "Second era.", "M1"],
                ["Contrast or link the two periods.", "Comparison.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-19",
              "advanced",
              "To what extent has Kenya's independence struggle shaped its post-1963 political culture?",
              mcq(
                [
                  "It had no influence at all",
                  "It left a legacy of strong nationalism, pride in self-rule and a tendency for dominant parties, while also generating expectations of land and economic justice still being fulfilled",
                  "It made Kenyans reject all foreign influence",
                  "It caused the return of colonial administration",
                ],
                1,
              ),
              "A legacy of nationalism and self-rule alongside unmet expectations of land and economic justice",
              ["Independence created national pride.", "But land and economic grievances persisted."],
            ),
            q1(
              "hist10a-post-20",
              "foundation",
              "The attempted coup of 1982 in Kenya occurred during the presidency of:",
              mcq(
                [
                  "Jomo Kenyatta",
                  "Daniel arap Moi",
                  "Mwai Kibaki",
                  "Uhuru Kenyatta",
                ],
                1,
              ),
              "Daniel arap Moi",
              ["The August 1982 coup attempt happened under Moi.", "Recall the coup attempt."],
            ),
            bq({
              key: "hist10a-post-21",
              difficulty: "standard",
              prompt:
                "State two functions of county governments under Kenya's devolution system.",
              answer: text([
                "providing local services such as markets, dispensaries and local roads; raising and managing county revenue through own-source income",
                "local service delivery and local revenue raising",
              ]),
              finalAnswer:
                 "Two functions, e.g. delivering local services and raising own-source revenue",
              steps: [
                ["Counties deliver services close to citizens.", "Function one.", "A1"],
                ["Counties raise and manage their own revenue.", "Function two.", "A1"],
              ],
            }),
            q1(
              "hist10a-post-22",
              "standard",
              "Which institution is responsible for conducting elections in Kenya under the 2010 Constitution?",
              mcq(
                [
                  "The Supreme Court",
                  "The Independent Electoral and Boundaries Commission (IEBC)",
                  "The county assembly",
                  "The Kenya Defence Forces",
                ],
                1,
              ),
              "The Independent Electoral and Boundaries Commission (IEBC)",
              ["The IEBC manages elections and constituency boundaries.", "Recall the electoral body."],
            ),
            q1(
              "hist10a-post-23",
              "advanced",
              "Assess whether Kenya's post-independence development has been a success or a failure overall.",
              mcq(
                [
                  "Complete success — all problems were solved at independence",
                  "Mixed: real gains in growth, education and democracy, but persistent challenges in inequality, land, corruption and service delivery remain",
                  "Complete failure — nothing improved since 1963",
                  "Kenya has no development challenges today",
                ],
                1,
              ),
              "Mixed success — growth and democracy alongside persistent inequality and service challenges",
              ["Acknowledge both achievements and continuing problems.", "Balanced assessment."],
            ),
          ],
        }),

        /* ============================================================ */
        /* Concept 4: World wars and the Cold War                       */
        /* ============================================================ */
        makeConcept({
          slug: "world-wars-and-cold-war",
          title: "The world wars and the Cold War",
          summary:
            "Explain the causes and consequences of the First and Second World Wars and the origins and end of the Cold War.",
          lesson: {
            objectives: [
              "Identify the main causes of the First and Second World Wars",
              "Describe the East African campaign and the creation of the United Nations",
              "Explain the origins, features and end of the Cold War",
            ],
            explanation: [
              "The First World War (1914-1918) grew from long-term tensions: imperial competition, militarism, nationalism and a system of alliances that turned a regional crisis into a continental war after the assassination of Archduke Franz Ferdinand in Sarajevo in 1914. Fighting spread worldwide, including to East Africa where German forces under General von Lettow-Vorbeck and the King's African Rifles fought a famous guerrilla campaign. The war ended with the defeat of the Central Powers and the Treaty of Versailles, which punished Germany heavily and planted seeds for the next war.",
              "The Second World War (1939-1945) resulted from the failure of Versailles, the rise of fascism in Germany, Italy and Japan, and the policy of appeasement. Germany invaded Poland in September 1939; Japan's attack on Pearl Harbor in 1941 brought in the USA. The war ended in 1945 after atomic bombs were dropped on Japan. Its aftermath created the United Nations in 1945 to keep peace, but the wartime alliance between the USA and USSR collapsed into rivalry.",
              "The Cold War (roughly 1947-1991) was a struggle between the capitalist USA and communist USSR without direct war. The Iron Curtain divided Europe, the Truman Doctrine (1947) committed the USA to containment, NATO (1949) and the Warsaw Pact (1955) formed rival alliances, and both sides raced in nuclear weapons and the space race. Flashpoints like the Berlin Wall and the Cuban Missile Crisis (1962) brought the world close to nuclear war. The Cold War ended with the fall of the Berlin Wall in 1989 and the collapse of the Soviet Union in 1991.",
            ],
            keyFacts: [
              {
                title: "WWI 1914-18",
                statement:
                  "Causes: imperialism, militarism, alliances, nationalism; Sarajevo assassination 1914.",
              },
              {
                title: "East Africa campaign",
                statement:
                  "Von Lettow-Vorbeck's German forces vs the King's African Rifles.",
              },
              {
                title: "WWII 1939-45",
                statement:
                  "Fascism, appeasement failure, Pearl Harbor 1941, atomic bombs 1945; UN created.",
              },
              {
                title: "Cold War",
                statement:
                  "USA vs USSR rivalry; NATO and Warsaw Pact; ended 1989-91.",
              },
            ],
            workedExample: {
              problem:
"A rivalry between two superpowers produced proxy wars, an arms race and the space race but never direct fighting between them. What is this called?",
              steps: [
                "The USA and USSR never fought each other directly.",
                "Their competition without direct war is the Cold War.",
              ],
              answer: "The Cold War",
            },
            commonMistakes: [
              "Thinking the USA and USSR fought each other in the Cold War — they fought proxy wars only",
              "Confusing the causes of WWI (alliances, imperialism) with WWII (Versailles, fascism)",
              "Thinking the UN was created before WWII — it was founded in 1945 after the war",
              "Forgetting that the East African campaign was part of WWI, not WWII",
            ],
            realLifeLink:
              "The United Nations, created in 1945 after WWII, still works today to prevent war — Kenya is a member and has contributed peacekeepers to UN missions.",
            diagrams: [coldWarFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Imperialism",
              statement:
                "The policy of extending a nation's power and influence over other lands.",
            },
            {
              kind: "definition",
              title: "Appeasement",
              statement:
                "Giving in to an aggressor's demands to avoid war — discredited before WWII.",
            },
            {
              kind: "definition",
              title: "Containment",
              statement:
                "US policy of stopping the spread of communism, begun with the Truman Doctrine.",
            },
            {
              kind: "property",
              title: "Proxy war",
              statement:
                "A conflict where superpowers support opposing sides without fighting directly.",
            },
          ],
          questions: [
            q1(
              "hist10a-war-01",
              "foundation",
              "The assassination that triggered the First World War in 1914 was of:",
              mcq(
                [
                  "Tsar Nicholas II",
                  "Archduke Franz Ferdinand",
                  "Kaiser Wilhelm II",
                  "King George V",
                ],
                1,
              ),
              "Archduke Franz Ferdinand",
              ["His assassination in Sarajevo set off the alliance system.", "Recall the spark of WWI."],
            ),
            q1(
              "hist10a-war-02",
              "foundation",
              "Which country did Germany invade in September 1939, beginning the Second World War?",
              mcq(
                [
                  "France",
                  "Poland",
                  "Britain",
                  "Czechoslovakia",
                ],
                1,
              ),
              "Poland",
              ["Germany's invasion of Poland on 1 September 1939 began WWII.", "Recall the outbreak of WWII."],
            ),
            q1(
              "hist10a-war-03",
              "foundation",
              "The attack on Pearl Harbor in 1941 brought which country into the Second World War?",
              mcq(
                [
                  "The Soviet Union",
                  "China",
                  "The United States of America",
                  "India",
                ],
                2,
              ),
              "The United States of America",
              ["Pearl Harbor, December 1941, drew the USA into WWII.", "Recall US entry into WWII."],
            ),
            q1(
              "hist10a-war-04",
              "foundation",
              "The United Nations was created in:",
              mcq(
                [
                  "1919",
                  "1939",
                  "1945",
                  "1961",
                ],
                2,
              ),
              "1945",
              ["The UN was founded at the end of WWII to maintain peace.", "Recall the UN's origin."],
            ),
            q1(
              "hist10a-war-05",
              "foundation",
              "During the Cold War, NATO was the military alliance led by:",
              mcq(
                [
                  "The Soviet Union",
                  "The United States and Western Europe",
                  "China",
                  "The United Nations",
                ],
                1,
              ),
              "The USA and Western Europe",
              ["NATO (1949) grouped Western powers against the USSR.", "Recall the alliances."],
            ),
            q1(
              "hist10a-war-06",
              "foundation",
              "The Warsaw Pact was formed in 1955 as the Soviet-led answer to:",
              mcq(
                [
                  "The League of Nations",
                  "NATO",
                  "The United Nations",
                  "The Marshall Plan",
                ],
                1,
              ),
              "NATO",
              ["The Warsaw Pact mirrored NATO in Eastern Europe.", "Recall the rival alliance."],
            ),
            q1(
              "hist10a-war-07",
              "foundation",
              "The Berlin Wall, built in 1961, divided:",
              mcq(
                [
                  "East and West Germany",
                  "North and South Korea",
                  "China and Taiwan",
                  "Vietnam into two",
                ],
                0,
              ),
              "East and West Germany",
              ["The wall separated communist East Berlin from West Berlin.", "Recall the Cold War symbol."],
            ),
            q1(
              "hist10a-war-08",
              "foundation",
              "The Cuban Missile Crisis of 1962 brought the world closest to:",
              mcq(
                [
                  "A new world war in Europe",
                  "Nuclear war between the USA and USSR",
                  "The collapse of NATO",
                  "A colonial war in Africa",
                ],
                1,
              ),
              "Nuclear war between the USA and USSR",
              ["Soviet missiles in Cuba nearly triggered nuclear exchange.", "Recall the crisis."],
            ),
            q1(
              "hist10a-war-09",
              "foundation",
              "The 'Iron Curtain' was a term used to describe:",
              mcq(
                [
                  "A wall around Russia only",
                  "The division between communist Eastern Europe and Western Europe",
                  "A trade barrier on the Rhine",
                  "The border of the British Empire",
                ],
                1,
              ),
              "The division between communist Eastern Europe and Western Europe",
              ["Churchill coined 'Iron Curtain' for the East-West divide.", "Recall the term."],
            ),
            q1(
              "hist10a-war-10",
              "standard",
              "Explain two long-term causes of the First World War.",
              mcq(
                [
                  "Only the assassination caused it",
                  "Imperial competition, militarism, nationalism and the alliance system",
                  "The invention of the telephone",
                  "The end of slavery in America",
                ],
                1,
              ),
              "Imperialism, militarism, nationalism and alliances",
              ["M-A-I-N: militarism, alliances, imperialism, nationalism.", "Recall the four causes."],
            ),
            bq({
              key: "hist10a-war-11",
              difficulty: "standard",
              prompt:
                "State two consequences of the Treaty of Versailles for Germany.",
              answer: text([
                "Germany was forced to accept blame for the war and pay heavy reparations; it lost territory and had its military restricted",
                "war guilt, reparations, territorial losses and military limits",
              ]),
              finalAnswer:
                 "Two consequences, e.g. war guilt with reparations and territorial/military restrictions",
              steps: [
                ["The treaty assigned war guilt and imposed reparations.", "First consequence.", "A1"],
                ["Germany lost territory and its military was limited.", "Second consequence.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-12",
              "standard",
              "What was unusual about the fighting in East Africa during the First World War?",
              mcq(
                [
                  "There was no fighting at all",
                  "A small German force under von Lettow-Vorbeck fought a successful guerrilla campaign against much larger Allied forces",
                  "The war was won by naval battles only",
                  "Kenyan askaris fought for Germany only",
                ],
                1,
              ),
              "Von Lettow-Vorbeck's outnumbered German force fought a famous guerrilla campaign",
              ["German forces used guerrilla tactics for four years.", "Recall the East African campaign."],
            ),
            bq({
              key: "hist10a-war-13",
              difficulty: "standard",
              prompt:
                "Give two reasons why the Second World War was more destructive than the First.",
              answer: text([
                "it was fought on more continents with new weapons such as tanks, aircraft and atomic bombs; civilians were deliberately targeted in bombing campaigns and the Holocaust",
                "wider global scale, new weapons including atom bombs, and deliberate targeting of civilians",
              ]),
              finalAnswer:
                 "Wider global fighting, more destructive weapons including atom bombs, and mass civilian casualties",
              steps: [
                ["WWII spread across Europe, Asia and Africa with new weapons.", "Scale and weapons.", "A1"],
                ["Civilians were mass targets — bombing and the Holocaust.", "Human cost.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-14",
              "standard",
              "The policy of 'appeasement' failed before WWII because it:",
              mcq(
                [
                  "Succeeded in preventing all war",
                  "Encouraged Hitler's aggression by giving in to his demands, such as over Czechoslovakia",
                  "Was invented after the war ended",
                  "Applied only to Japan",
                ],
                1,
              ),
              "Giving in to Hitler's demands only encouraged further aggression",
              ["Munich 1938 showed appeasement failed.", "Recall appeasement's failure."],
            ),
            bq({
              key: "hist10a-war-15",
              difficulty: "standard",
              prompt:
                "Explain two features of the Cold War that show it was a war 'without fighting'.",
              answer: text([
                "the superpowers never fought each other directly — they fought proxy wars in Korea and Vietnam; they competed through an arms race, propaganda, espionage and the space race",
                "no direct fighting — instead proxy wars, arms race and ideological competition",
              ]),
              finalAnswer:
                 "No direct superpower war — proxy conflicts, arms race, propaganda and space competition instead",
              steps: [
                ["State there was no direct USA-USSR fighting.", "Key feature.", "B1"],
                ["Give examples: proxy wars, arms race, space race.", "Illustration.", "A1"],
                ["Explain this kept tension below open war.", "Explanation.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-16",
              "advanced",
              "Analyse how the outcome of WWII led directly to the Cold War.",
              mcq(
                [
                  "WWII had nothing to do with the Cold War",
                  "The defeat of Germany and Japan left the USA and USSR as rival superpowers with incompatible systems, each seeking to shape postwar Europe",
                  "The Cold War started before WWII",
                  "The UN prevented all rivalry",
                ],
                1,
              ),
              "WWII left USA and USSR as rival superpowers competing for influence in postwar Europe",
              ["Nazi defeat created a power vacuum.", "Two superpowers with opposing ideologies filled it."],
            ),
            bq({
              key: "hist10a-war-17",
              difficulty: "advanced",
              prompt:
                "Discuss the role of nuclear weapons in shaping the Cold War.",
              answer: text([
                "nuclear weapons created a balance of terror — Mutually Assured Destruction — that prevented direct war between the superpowers but fuelled an expensive arms race; crises like Cuba (1962) showed how close accident or misjudgement could bring nuclear war, while also driving the space race and civil defence preparations",
                "nuclear deterrence prevented direct war but fuelled the arms race and near-misses like Cuba",
              ]),
              finalAnswer:
                 "Nuclear weapons deterred direct war but drove the arms race and constant crisis risk such as Cuba 1962",
              steps: [
                ["Explain deterrence/MAD preventing direct war.", "Deterrent effect.", "M1"],
                ["Explain the arms race cost and crisis risk (Cuba).", "Consequences.", "M1"],
                ["Conclude the paradox: peace through fear.", "Evaluation.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-18",
              "advanced",
              "Evaluate the view that the Treaty of Versailles was the main cause of the Second World War.",
              mcq(
                [
                  "The treaty had nothing to do with WWII",
                  "It was a major cause — harsh reparations and war guilt bred German resentment — but WWII also resulted from fascism, appeasement failure and the Depression",
                  "The treaty alone caused WWII with no other factors",
                  "WWII was caused only by the assassination of Franz Ferdinand",
                ],
                1,
              ),
              "A major cause through resentment and instability, alongside fascism, appeasement failure and economic crisis",
              ["Versailles created resentment and instability.", "But other factors like fascism and appeasement were decisive too."],
            ),
            bq({
              key: "hist10a-war-19",
              difficulty: "advanced",
              prompt:
                "Explain how the Cold War affected countries outside Europe and North America.",
              answer: text([
                "the Cold War became global through proxy wars in Korea, Vietnam and elsewhere, superpower rivalry in Africa, Latin America and Asia, arms sales to client states, and the space race; developing countries often had to choose sides or were drawn into conflicts, while the nuclear threat hung over the whole world",
                "proxy wars, superpower rivalry in developing regions, arms sales and the global nuclear threat",
              ]),
              finalAnswer:
                 "The Cold War spread globally through proxy wars, superpower rivalry in developing regions and the nuclear threat",
              steps: [
                ["Give examples of proxy/global conflicts.", "Global spread.", "M1"],
                ["Explain impact on developing countries (choosing sides, arms).", "Effect on others.", "M1"],
                ["Mention the worldwide nuclear threat.", "Conclusion.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-20",
              "foundation",
              "The fall of which structure in 1989 symbolised the end of the Cold War?",
              mcq(
                [
                  "The Eiffel Tower",
                  "The Berlin Wall",
                  "The Kremlin",
                  "The Iron Curtain treaty",
                ],
                1,
              ),
              "The Berlin Wall",
              ["The wall's fall in November 1989 opened the way to 1991.", "Recall the end of the Cold War."],
            ),
            q1(
              "hist10a-war-21",
              "standard",
              "Which pairing correctly matches a Cold War organisation to its side?",
              mcq(
                [
                  "NATO — Soviet bloc",
                  "Warsaw Pact — communist Eastern Europe",
                  "NATO — communist China",
                  "Warsaw Pact — the United Nations",
                ],
                1,
              ),
              "Warsaw Pact — communist Eastern Europe",
              ["Warsaw Pact (1955) linked USSR and its satellites.", "Match alliance to bloc."],
            ),
            bq({
              key: "hist10a-war-22",
              difficulty: "standard",
              prompt:
                "State two ways in which the Cold War ended.",
              answer: text([
                "the fall of the Berlin Wall in 1989 and the collapse of the Soviet Union in 1991",
                "1989 Berlin Wall fall and 1991 Soviet collapse",
              ]),
              finalAnswer:
                 "The Berlin Wall fell in 1989 and the Soviet Union collapsed in 1991",
              steps: [
                ["Recall the 1989 fall of the Berlin Wall.", "First event.", "A1"],
                ["Recall the 1991 collapse of the USSR.", "Second event.", "A1"],
              ],
            }),
            q1(
              "hist10a-war-23",
              "advanced",
              "To what extent did the atomic bombs dropped on Japan in 1945 shorten the Second World War?",
              mcq(
                [
                  "They had no effect whatsoever",
                  "They were decisive — Japan surrendered shortly after, though historians debate whether invasion or Soviet entry would have ended it anyway",
                  "They started the war",
                  "They were dropped on Germany",
                ],
                1,
              ),
              "They helped end the war quickly, though historians debate the exact role",
              ["Japan surrendered in August 1945.", "The debate centres on alternatives like Soviet entry."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "governance-rights-and-citizenship",
      title: "Governance, Human Rights and Citizenship",
      description:
        "Understand how Kenya is governed — the arms of government, democracy, devolution and the rule of law — and the rights and duties of citizens.",
      concepts: [
        /* ============================================================ */
        /* Concept 5: Governance and democracy                          */
        /* ============================================================ */
        makeConcept({
          slug: "governance-and-democracy",
          title: "Governance and democracy in Kenya",
          summary:
            "Describe the functions of government, the arms of government under the 2010 Constitution, democracy, the rule of law and public participation.",
          lesson: {
            objectives: [
              "Explain the functions of government",
              "Describe the three arms of government and checks and balances in Kenya",
              "Explain democracy, the rule of law and citizens' participation",
            ],
            explanation: [
              "Government is the institution that makes and enforces rules for a country. Its core functions are making laws (legislation), enforcing them (executive) and interpreting them (judiciary). Governments differ in form: democracy allows citizens to choose leaders through elections; a monarchy has a hereditary ruler; a dictatorship concentrates power without accountability.",
              "Kenya's 2010 Constitution establishes three arms of government. The executive is led by the President and Cabinet, which implements laws and policies. The legislature — the National Assembly and Senate — makes laws and oversees the executive. The judiciary, led by the Supreme Court, interprets the Constitution and settles disputes independently. These arms check and balance each other so no single body becomes too powerful.",
              "Democracy in Kenya means citizens choose leaders by secret ballot in elections managed by the IEBC, with regular elections for president, MPs and county leaders. The rule of law requires that everyone — leaders and citizens alike — obeys the law, and courts punish lawbreakers fairly. Accountability means leaders must answer for their actions. Citizens participate not only by voting but also through public participation forums, civil society, the media and community organisations.",
              "Devolution adds a fourth layer: 47 county governments deliver services such as health, markets and local roads, and citizens hold them accountable through elected governors, senators and members of county assembly.",
            ],
            keyFacts: [
              {
                title: "Three functions",
                statement:
                  "Make laws, enforce laws and interpret laws.",
              },
              {
                title: "Executive",
                statement: "President and Cabinet implement laws and policies.",
              },
              {
                title: "Legislature",
                statement:
                  "National Assembly and Senate make laws and oversee the executive.",
              },
              {
                title: "Judiciary",
                statement:
                  "Supreme Court and lower courts interpret law independently.",
              },
            ],
            workedExample: {
              problem:
"A court rules that a government policy violates citizens' constitutional rights. Which arm of government is acting, and what principle does this show?",
              steps: [
                "A court interpreting the Constitution is the judiciary.",
                "Overruling policy shows the rule of law and checks and balances.",
              ],
              answer:
                "The judiciary; it shows the rule of law and checks and balances on the executive",
            },
            commonMistakes: [
              "Thinking the President makes all laws — Parliament legislates, the executive implements",
              "Believing the judiciary is controlled by the government — it is independent",
              "Confusing democracy with mere voting — it also includes participation, accountability and the rule of law",
              "Thinking devolution abolished the national government — both levels now exist",
            ],
            realLifeLink:
              "When you vote in a general election or a county election, you exercise the most fundamental act of democracy — choosing who governs you.",
            diagrams: [governmentTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Government",
              statement:
                "The institution that makes and enforces rules for a country.",
            },
            {
              kind: "definition",
              title: "Democracy",
              statement:
                "Government of the people, by the people, through elections and participation.",
            },
            {
              kind: "principle",
              title: "Rule of law",
              statement:
                "Everyone, including leaders, is subject to and equal before the law.",
            },
            {
              kind: "principle",
              title: "Checks and balances",
              statement:
                "The three arms of government limit each other to prevent abuse of power.",
            },
          ],
          questions: [
            q1(
              "hist10a-gov-01",
              "foundation",
              "Which of the following is NOT a core function of government?",
              mcq(
                [
                  "Making laws",
                  "Enforcing laws",
                  "Interpreting laws",
                  "Owning all private businesses",
                ],
                3,
              ),
              "Owning all private businesses",
              ["Government makes, enforces and interprets laws; it does not own all businesses.", "Recall the functions of government."],
            ),
            q1(
              "hist10a-gov-02",
              "foundation",
              "A form of government in which citizens choose their leaders through elections is:",
              mcq(
                [
                  "A monarchy",
                  "A dictatorship",
                  "A democracy",
                  "An oligarchy",
                ],
                2,
              ),
              "A democracy",
              ["Democracy means rule by the people through elections.", "Recall the types of government."],
            ),
            q1(
              "hist10a-gov-03",
              "foundation",
              "Under the 2010 Constitution, the arm of government that makes laws is:",
              mcq(
                [
                  "The executive",
                  "The judiciary",
                  "The legislature",
                  "The county assembly",
                ],
                2,
              ),
              "The legislature",
              ["Parliament — the National Assembly and Senate — makes laws.", "Match arm to function."],
            ),
            q1(
              "hist10a-gov-04",
              "foundation",
              "Which arm of government interprets the Constitution and settles disputes?",
              mcq(
                [
                  "The executive",
                  "The judiciary",
                  "The legislature",
                  "The police",
                ],
                1,
              ),
              "The judiciary",
              ["Courts, topped by the Supreme Court, interpret the law.", "Match arm to function."],
            ),
            q1(
              "hist10a-gov-05",
              "foundation",
              "The President and Cabinet form the:",
              mcq(
                [
                  "Legislature",
                  "Judiciary",
                  "Executive",
                  "Electoral commission",
                ],
                2,
              ),
              "Executive",
              ["The executive implements laws and policies.", "Recall the arms of government."],
            ),
            q1(
              "hist10a-gov-06",
              "foundation",
              "The Supreme Court is the highest court in:",
              mcq(
                [
                  "The United Nations",
                  "Kenya",
                  "The African Union",
                  "East Africa",
                ],
                1,
              ),
              "Kenya",
              ["The Supreme Court heads Kenya's independent judiciary.", "Recall the judicial structure."],
            ),
            q1(
              "hist10a-gov-07",
              "foundation",
              "A monarchy differs from a democracy because a monarchy is ruled by:",
              mcq(
                [
                  "Elected representatives only",
                  "A hereditary ruler such as a king or queen",
                  "A council of elders",
                  "Foreign governors",
                ],
                1,
              ),
              "A hereditary ruler such as a king or queen",
              ["In a monarchy, leadership passes through the family line.", "Contrast monarchy and democracy."],
            ),
            q1(
              "hist10a-gov-08",
              "foundation",
              "The two houses of Kenya's Parliament are:",
              mcq(
                [
                  "The Senate and the House of Chiefs",
                  "The National Assembly and the Senate",
                  "The Cabinet and the IEBC",
                  "The Supreme Court and the Court of Appeal",
                ],
                1,
              ),
              "The National Assembly and the Senate",
              ["Kenya's Parliament is bicameral: Assembly plus Senate.", "Recall Parliament's composition."],
            ),
            q1(
              "hist10a-gov-09",
              "foundation",
              "A system where each arm of government can limit the powers of the others is called:",
              mcq(
                [
                  "Federalism",
                  "Checks and balances",
                  "Devolution",
                  "Autocracy",
                ],
                1,
              ),
              "Checks and balances",
              ["Checks and balances prevent any one arm becoming too powerful.", "Recall the principle."],
            ),
            q1(
              "hist10a-gov-10",
              "standard",
              "Explain two reasons why an independent judiciary is important in a democracy.",
              mcq(
                [
                  "It makes the government more popular",
                  "It ensures laws are applied fairly to everyone including leaders, and it protects citizens' constitutional rights from abuse",
                  "It allows judges to make laws",
                  "It removes the need for elections",
                ],
                1,
              ),
              "It applies the law fairly to all and protects citizens' rights from abuse",
              ["Independent courts check the executive.", "They guard citizens' rights."],
            ),
            bq({
              key: "hist10a-gov-11",
              difficulty: "standard",
              prompt:
                "State two ways in which citizens can participate in governance besides voting.",
              answer: text([
                "joining public participation forums for bills and budgets; engaging through civil society, media, community organisations or contacting representatives",
                "public participation forums, civil society/media engagement, contacting representatives",
              ]),
              finalAnswer:
                 "Two ways, e.g. public participation forums and civil society or media engagement",
              steps: [
                ["Public participation is a constitutional right in Kenya.", "Context.", "B1"],
                ["First valid way, e.g. participation forums or civil society.", "Award 1 mark.", "A1"],
                ["Second valid way, e.g. media engagement or contacting representatives.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist10a-gov-12",
              "standard",
              "Which statement about the rule of law is correct?",
              mcq(
                [
                  "Leaders are above the law",
                  "Everyone including government leaders is subject to the law and equal before it",
                  "Only citizens must obey laws; leaders may ignore them",
                  "The rule of law means no laws exist",
                ],
                1,
              ),
              "Everyone including leaders is subject to and equal before the law",
              ["The rule of law binds leaders and citizens alike.", "Recall the principle."],
            ),
            bq({
              key: "hist10a-gov-13",
              difficulty: "standard",
              prompt:
                "Give two differences between national government and county government in Kenya.",
              answer: text([
                "national government handles defence, foreign affairs and currency while counties handle local services like health and markets; national leaders are president and MPs while counties have governors and members of county assembly",
                "different functions (national vs local services) and different leaders (president/MPs vs governors/MCAs)",
              ]),
              finalAnswer:
                 "Two differences, e.g. national handles defence/foreign affairs while counties deliver local services",
              steps: [
                ["Compare functions: national (defence, foreign affairs) vs county (local services).", "Function difference.", "A1"],
                ["Compare leadership: president/MPs vs governors/MCAs.", "Leadership difference.", "A1"],
              ],
            }),
            q1(
              "hist10a-gov-14",
              "standard",
              "Why are regular elections essential to democracy?",
              mcq(
                [
                  "They guarantee the same party always wins",
                  "They let citizens periodically choose and remove their leaders, making government accountable",
                  "They are only a formality with no effect",
                  "They decide court cases",
                ],
                1,
              ),
              "They let citizens choose and remove leaders, making government accountable",
              ["Elections are the mechanism of accountability.", "Recall democratic accountability."],
            ),
            bq({
              key: "hist10a-gov-15",
              difficulty: "standard",
              prompt:
                "Explain two reasons why accountability is important in government.",
              answer: text([
                "accountability ensures leaders answer for their actions, reducing corruption and abuse of power; it gives citizens confidence that public resources are used properly and that poor performance has consequences",
                "accountability deters abuse and corruption and ensures public resources serve citizens",
              ]),
              finalAnswer:
                 "Accountability deters corruption and abuse and ensures leaders answer to citizens",
              steps: [
                ["Explain the deterrent effect on corruption/abuse.", "Anti-corruption.", "M1"],
                ["Explain that citizens can sanction poor leaders.", "Citizen role.", "A1"],
              ],
            }),
            q1(
              "hist10a-gov-16",
              "advanced",
              "Analyse how checks and balances prevent abuse of power in Kenya's government.",
              mcq(
                [
                  "They have no effect — the president controls everything",
                  "The executive implements, the legislature makes and oversees laws, and the independent judiciary interprets them, so each arm can block the others' excesses",
                  "They apply only in other countries",
                  "They mean all arms always agree",
                ],
                1,
              ),
              "Each arm can block the others' excesses — executive implements, legislature oversees, judiciary interprets",
              ["Separation of powers divides authority.", "Each arm checks the others."],
            ),
            bq({
              key: "hist10a-gov-17",
              difficulty: "advanced",
              prompt:
                "Evaluate the effectiveness of devolution in improving governance in Kenya.",
              answer: text([
                "devolution has brought services closer to citizens, created local accountability through elected county leaders and allowed policies to reflect local needs; however challenges remain such as uneven county capacity, corruption and dependence on national transfers, so its success is real but incomplete",
                "devolution improved local service delivery and accountability but faces capacity, corruption and funding challenges",
              ]),
              finalAnswer:
                 "Devolution improved local governance and accountability, though capacity and corruption challenges remain",
              steps: [
                ["Give benefits: proximity of services, local accountability, localised policies.", "Achievements.", "M1"],
                ["Give challenges: capacity, corruption, funding dependence.", "Limitations.", "M1"],
                ["Reach a balanced judgement.", "Evaluation.", "A1"],
              ],
              notes: ["Accept a balanced assessment with both benefits and challenges."],
            }),
            q1(
              "hist10a-gov-18",
              "advanced",
              "Compare a democracy and a dictatorship in terms of accountability and citizens' rights.",
              mcq(
                [
                  "They are identical systems",
                  "In a democracy citizens choose leaders and enjoy rights protected by law; in a dictatorship power is concentrated, opposition is suppressed and rights are limited",
                  "Dictatorships are always more democratic",
                  "Democracy has no rules at all",
                ],
                1,
              ),
              "Democracy: chosen leaders, protected rights; dictatorship: concentrated power, suppressed opposition",
              ["Contrast accountability and rights in both systems.", "Recall the contrast."],
            ),
            bq({
              key: "hist10a-gov-19",
              difficulty: "advanced",
              prompt:
                "Explain how the media and civil society strengthen democracy in Kenya.",
              answer: text([
                "the media informs citizens, exposes corruption and provides a platform for debate; civil society organisations monitor government, advocate for rights and mobilise citizens; together they keep leaders accountable and make democracy more participatory",
                "media and civil society inform citizens, expose corruption and keep leaders accountable",
              ]),
              finalAnswer:
                 "Media and civil society inform citizens, expose wrongdoing and hold leaders accountable",
              steps: [
                ["Explain media's watchdog and information role.", "Media role.", "M1"],
                ["Explain civil society's monitoring and advocacy role.", "Civil society role.", "M1"],
                ["Link both to accountability in democracy.", "Conclusion.", "A1"],
              ],
            }),
            q1(
              "hist10a-gov-20",
              "foundation",
              "Who heads Kenya's independent judiciary?",
              mcq(
                [
                  "The President",
                  "The Chief Justice",
                  "The Speaker of Parliament",
                  "The IEBC chairperson",
                ],
                1,
              ),
              "The Chief Justice",
              ["The Chief Justice heads the judiciary and the Supreme Court.", "Recall judicial leadership."],
            ),
            q1(
              "hist10a-gov-21",
              "standard",
              "What is the main duty of the National Assembly in Kenya?",
              mcq(
                [
                  "Running the civil service",
                  "Making laws and providing oversight of the executive",
                  "Interpreting the Constitution",
                  "Conducting county elections only",
                ],
                1,
              ),
              "Making laws and overseeing the executive",
              ["Parliament legislates and holds the executive accountable.", "Recall legislative functions."],
            ),
            bq({
              key: "hist10a-gov-22",
              difficulty: "standard",
              prompt:
                "Give two ways in which the executive is held accountable in Kenya.",
              answer: text([
                "Parliament questions ministers and can reject budgets or laws; citizens can challenge government actions in court and through elections",
                "parliamentary oversight and judicial/electoral accountability",
              ]),
              finalAnswer:
                 "Two ways, e.g. parliamentary oversight and court challenges or elections",
              steps: [
                ["Parliamentary oversight of ministers and budgets.", "Method one.", "A1"],
                ["Judicial review or electoral accountability.", "Method two.", "A1"],
              ],
            }),
            q1(
              "hist10a-gov-23",
              "advanced",
              "Assess whether Kenya's system of government adequately protects citizens from abuse of power.",
              mcq(
                [
                  "It offers no protection at all",
                  "It provides strong protection through separated powers, independent courts and elections, though weaknesses such as corruption and weak institutions can still allow abuse",
                  "It protects citizens completely with no exceptions",
                  "Only the military protects citizens",
                ],
                1,
              ),
              "Strong institutional protection exists, though corruption and weak institutions can undermine it",
              ["Checks and balances protect citizens.", "But institutional weaknesses remain."],
            ),
          ],
        }),

        /* ============================================================ */
        /* Concept 6: Human rights and citizenship                      */
        /* ============================================================ */
        makeConcept({
          slug: "human-rights-and-citizenship",
          title: "Human rights and citizenship",
          summary:
            "Define human rights, describe the Bill of Rights in Kenya's 2010 Constitution, and explain the rights and duties of a Kenyan citizen.",
          lesson: {
            objectives: [
              "Define human rights and identify their main categories",
              "Describe key rights guaranteed by the Constitution of Kenya 2010",
              "Explain the duties and responsibilities of citizens",
            ],
            explanation: [
              "Human rights are the basic entitlements and freedoms every person has simply by being human — they are universal, meaning they belong to all people regardless of nationality, race, religion or gender. The Universal Declaration of Human Rights (1948) first set out these rights internationally. They fall into categories: civil and political rights (life, liberty, free speech, fair trial), economic, social and cultural rights (work, health, education, food) and group rights protecting women, children and minorities.",
              "Kenya's 2010 Constitution contains a Bill of Rights that is among the most detailed in the world. It guarantees the right to life, human dignity, equality and freedom from discrimination, education, health care, clean water, adequate food, housing, and freedoms of expression, religion, association and movement. It also protects vulnerable groups such as children, persons with disabilities and minorities.",
              "Rights come with duties. A Kenyan citizen must obey the law, pay taxes, defend the country when required, protect the environment, respect others' rights and take part in community development. Citizenship is both a status and an active relationship with the state — citizens participate in elections, serve on juries, volunteer and hold leaders accountable. Rights without responsibilities lead to disorder; responsibilities without rights lead to oppression — the two must balance.",
            ],
            keyFacts: [
              {
                title: "Human rights",
                statement:
                  "Universal entitlements and freedoms belonging to every person.",
              },
              {
                title: "UDHR 1948",
                statement:
                  "The Universal Declaration of Human Rights set out rights internationally.",
              },
              {
                title: "Bill of Rights",
                statement:
                  "Kenya's 2010 Constitution guarantees life, education, health, equality and freedoms.",
              },
              {
                title: "Citizen duties",
                statement:
                  "Obey the law, pay taxes, defend the country, protect the environment.",
              },
            ],
            workedExample: {
              problem:
"A citizen refuses to pay taxes, saying rights do not require duties. Is this correct?",
              steps: [
                "Rights and duties are linked — every right has a matching responsibility.",
                "Paying taxes funds services like schools and hospitals that citizens have a right to.",
              ],
              answer:
                "No — rights come with duties such as paying taxes, which fund the services citizens are entitled to",
            },
            commonMistakes: [
              "Thinking human rights apply only to citizens — they belong to every human being",
              "Believing rights have no limits — they must be balanced with others' rights and public order",
              "Confusing rights with privileges — rights are entitlements, not favours",
              "Thinking duties are optional — they are obligations of citizenship",
            ],
            realLifeLink:
              "When a court frees someone detained without trial, or when a child is enrolled in free primary school, the Bill of Rights is working in real life.",
            diagrams: [rightsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Human rights",
              statement:
                "Universal entitlements and freedoms belonging to every person by virtue of being human.",
            },
            {
              kind: "law",
              title: "Bill of Rights",
              statement:
                "The rights guaranteed to every person in Kenya by the 2010 Constitution.",
            },
            {
              kind: "principle",
              title: "Universality",
              statement:
                "Human rights apply to all people everywhere, without discrimination.",
            },
            {
              kind: "principle",
              title: "Rights and duties",
              statement:
                "Rights come with responsibilities; citizens must balance the two.",
            },
          ],
          questions: [
            q1(
              "hist10a-rights-01",
              "foundation",
              "Human rights are best described as:",
              mcq(
                [
                  "Privileges granted by the government",
                  "Universal entitlements and freedoms belonging to every person",
                  "Rules made only for citizens",
                  "Rewards for good behaviour",
                ],
                1,
              ),
              "Universal entitlements and freedoms belonging to every person",
              ["Rights belong to all humans, not just citizens.", "Recall the definition."],
            ),
            q1(
              "hist10a-rights-02",
              "foundation",
              "The Universal Declaration of Human Rights was adopted by the United Nations in:",
              mcq(
                [
                  "1919",
                  "1945",
                  "1948",
                  "1963",
                ],
                2,
              ),
              "1948",
              ["UDHR was proclaimed on 10 December 1948.", "Recall the UDHR date."],
            ),
            q1(
              "hist10a-rights-03",
              "foundation",
              "Which of the following is a civil and political right?",
              mcq(
                [
                  "The right to health care",
                  "The right to a fair trial",
                  "The right to free primary education",
                  "The right to clean water",
                ],
                1,
              ),
              "The right to a fair trial",
              ["Fair trial is civil-political; health, education and water are socio-economic.", "Classify the right."],
            ),
            q1(
              "hist10a-rights-04",
              "foundation",
              "The Bill of Rights in Kenya is found in:",
              mcq(
                [
                  "The Education Act",
                  "The Constitution of Kenya 2010",
                  "The Local Government Act",
                  "The Penal Code",
                ],
                1,
              ),
              "The Constitution of Kenya 2010",
              ["The 2010 Constitution contains Kenya's Bill of Rights.", "Recall where rights are guaranteed."],
            ),
            q1(
              "hist10a-rights-05",
              "foundation",
              "Which right guarantees every Kenyan access to education?",
              mcq(
                [
                  "Right to vote",
                  "Right to education",
                  "Right to own property",
                  "Right to freedom of movement",
                ],
                1,
              ),
              "Right to education",
              ["The Constitution guarantees the right to education for all.", "Recall the Bill of Rights."],
            ),
            q1(
              "hist10a-rights-06",
              "foundation",
              "A duty of a Kenyan citizen is to:",
              mcq(
                [
                  "Criticise the government always",
                  "Pay taxes",
                  "Refuse jury service",
                  "Ignore the environment",
                ],
                1,
              ),
              "Pay taxes",
              ["Citizens must pay taxes, obey the law and perform other duties.", "Recall citizen duties."],
            ),
            q1(
              "hist10a-rights-07",
              "foundation",
              "The right to freedom from discrimination means that:",
              mcq(
                [
                  "Only one ethnic group has rights",
                  "No person may be treated unfairly because of race, gender, religion or other status",
                  "Discrimination is always allowed",
                  "Only men have rights",
                ],
                1,
              ),
              "No unfair treatment based on race, gender, religion or status",
              ["Equality and non-discrimination are constitutional guarantees.", "Recall the equality right."],
            ),
            q1(
              "hist10a-rights-08",
              "foundation",
              "Citizenship means:",
              mcq(
                [
                  "Owning property in Nairobi",
                  "Legal membership of a state carrying rights and duties",
                  "Being born in Kenya only",
                  "Voting once in a lifetime",
                ],
                1,
              ),
              "Legal membership of a state carrying rights and duties",
              ["Citizenship is membership with both rights and duties.", "Recall the definition."],
            ),
            q1(
              "hist10a-rights-09",
              "foundation",
              "Which group does the Bill of Rights specifically protect as vulnerable?",
              mcq(
                [
                  "Only wealthy citizens",
                  "Children, persons with disabilities and minorities",
                  "Only government officials",
                  "Foreign tourists only",
                ],
                1,
              ),
              "Children, persons with disabilities and minorities",
              ["The Bill of Rights gives special protection to vulnerable groups.", "Recall protected groups."],
            ),
            q1(
              "hist10a-rights-10",
              "standard",
              "Explain two reasons why human rights are called 'universal'.",
              mcq(
                [
                  "They apply only in Western countries",
                  "They belong to every person everywhere regardless of nationality, race, religion or gender",
                  "They apply only to adults",
                  "They are granted only by treaties Kenya signed",
                ],
                1,
              ),
              "They belong to every person everywhere without discrimination",
              ["Universality means all humans everywhere.", "Recall the principle of universality."],
            ),
            bq({
              key: "hist10a-rights-11",
              difficulty: "standard",
              prompt:
                "State two duties of a Kenyan citizen under the Constitution.",
              answer: text([
                "obeying the law and paying taxes; defending the country when required, protecting the environment and taking part in community development",
                "obey the law, pay taxes, defend the country, protect the environment",
              ]),
              finalAnswer:
                 "Two duties, e.g. obeying the law and paying taxes",
              steps: [
                ["Recall citizen duties under the Constitution.", "Context.", "B1"],
                ["First correct duty, e.g. obeying the law or paying taxes.", "Award 1 mark.", "A1"],
                ["Second correct duty, e.g. defending the country or protecting the environment.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-12",
              "standard",
              "Which of the following is an economic, social and cultural right?",
              mcq(
                [
                  "Freedom of speech",
                  "The right to health care",
                  "The right to vote",
                  "Freedom of religion",
                ],
                1,
              ),
              "The right to health care",
              ["Health, education and work are ESC rights; speech, vote and religion are civil-political.", "Classify the right."],
            ),
            bq({
              key: "hist10a-rights-13",
              difficulty: "standard",
              prompt:
                "Explain two ways in which the Bill of Rights protects vulnerable groups in Kenya.",
              answer: text([
                "it guarantees special protection for children, persons with disabilities and minorities; it requires the state to take positive steps to ensure their rights are realised, such as accessible education and protection from abuse",
                "special protection for children, disabled persons and minorities through positive state action",
              ]),
              finalAnswer:
                 "Special protection for children, persons with disabilities and minorities through positive state action",
              steps: [
                ["Name the protected groups.", "Groups.", "B1"],
                ["Explain protection: special rights and state obligations.", "Mechanism.", "A1"],
                ["Give an example such as accessible education or anti-abuse protection.", "Example.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-14",
              "standard",
              "Why is it said that rights and duties are two sides of the same coin?",
              mcq(
                [
                  "They have nothing to do with each other",
                  "Every right carries a matching responsibility, and fulfilling duties enables rights to be enjoyed by all",
                  "Duties replace all rights",
                  "Rights are only for those who have no duties",
                ],
                1,
              ),
              "Every right carries a matching responsibility, and duties enable rights for all",
              ["Rights and duties are complementary.", "Recall the rights-duties link."],
            ),
            bq({
              key: "hist10a-rights-15",
              difficulty: "standard",
              prompt:
                "Give two examples of how citizens can exercise their rights responsibly in Kenya.",
              answer: text([
                "voting in elections and standing for office; expressing opinions through media and public participation without harming others",
                "voting, standing for office, peaceful expression and public participation",
              ]),
              finalAnswer:
                 "Two examples, e.g. voting in elections and peaceful expression of views",
              steps: [
                ["Political participation: voting or standing for office.", "Method one.", "A1"],
                ["Responsible expression: media, forums, peaceful protest.", "Method two.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-16",
              "advanced",
              "Analyse how the Bill of Rights balances individual freedom with public order in Kenya.",
              mcq(
                [
                  "It removes all freedoms completely",
                  "It guarantees freedoms like expression and assembly while allowing reasonable limits where necessary to protect others' rights, public safety and order",
                  "It allows unlimited freedom with no limits ever",
                  "It applies only to foreigners",
                ],
                1,
              ),
              "It guarantees freedoms while permitting reasonable limits to protect others and public order",
              ["Rights are not absolute.", "Limits exist to balance freedoms with order."],
            ),
            bq({
              key: "hist10a-rights-17",
              difficulty: "advanced",
              prompt:
                "Discuss the role of the state in realising human rights in Kenya.",
              answer: text([
                "the state has a duty to respect rights (not violate them), protect rights (prevent abuses by others) and fulfil rights (provide services like education and health); the Bill of Rights obliges government to progressively realise economic and social rights within available resources",
                "the state must respect, protect and fulfil rights through law and service delivery",
              ]),
              finalAnswer:
                 "The state must respect, protect and fulfil human rights through law and service delivery",
              steps: [
                ["Explain 'respect' — the state must not violate rights.", "Duty one.", "M1"],
                ["Explain 'protect' and 'fulfil' — prevent abuses and provide services.", "Duties two and three.", "M1"],
                ["Note progressive realisation within available resources.", "Nuance.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-18",
              "advanced",
              "Evaluate the claim that human rights can never be limited.",
              mcq(
                [
                  "The claim is fully correct",
                  "Most rights can be reasonably limited to protect others' rights and public order, though some rights like freedom from torture are absolute",
                  "All rights are absolute with no exceptions",
                  "Rights can be limited arbitrarily by anyone",
                ],
                1,
              ),
              "Rights can be reasonably limited to protect others and order, though core rights like freedom from torture are absolute",
              ["Not all rights are absolute.", "Limits must be reasonable and lawful."],
            ),
            bq({
              key: "hist10a-rights-19",
              difficulty: "advanced",
              prompt:
                "Explain how Kenya's international obligations connect with its domestic Bill of Rights.",
              answer: text([
                "Kenya has ratified international treaties such as the UDHR and the African Charter on Human and Peoples' Rights, which obliges it to uphold human rights; the 2010 Constitution incorporates these standards domestically, so international commitments reinforce and expand the Bill of Rights and can be enforced in Kenyan courts",
                "international treaties Kenya has ratified reinforce the domestic Bill of Rights and are enforceable domestically",
              ]),
              finalAnswer:
                 "International human rights treaties reinforce Kenya's Bill of Rights and are enforceable domestically",
              steps: [
                ["Name international instruments (UDHR, African Charter).", "International framework.", "M1"],
                ["Explain incorporation into the 2010 Constitution.", "Domestic link.", "M1"],
                ["Explain enforceability in Kenyan courts.", "Enforcement.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-20",
              "foundation",
              "The right to a fair hearing means that:",
              mcq(
                [
                  "Everyone is guilty until proven innocent in public only",
                  "Every person accused of an offence has the right to be heard by an independent court",
                  "Only rich people get fair hearings",
                  "Courts may decide without hearing evidence",
                ],
                1,
              ),
              "Every accused person has the right to be heard by an independent court",
              ["Fair hearing is a fundamental right in the Bill of Rights.", "Recall the fair trial right."],
            ),
            q1(
              "hist10a-rights-21",
              "standard",
              "Which duty helps protect the environment as a citizen?",
              mcq(
                [
                  "Dumping waste in rivers",
                  "Participating in conservation and avoiding pollution",
                  "Cutting down all trees",
                  "Ignoring sanitation rules",
                ],
                1,
              ),
              "Participating in conservation and avoiding pollution",
              ["Environmental protection is a citizen duty under the Constitution.", "Recall the environmental duty."],
            ),
            bq({
              key: "hist10a-rights-22",
              difficulty: "standard",
              prompt:
                "Give two reasons why education is considered both a right and a duty in Kenya.",
              answer: text([
                "as a right, every child is entitled to free basic education; as a duty, parents must ensure their children attend school",
                "right: free basic education for all; duty: parents must send children to school",
              ]),
              finalAnswer:
                 "Right: free basic education for all; duty: parents must ensure children attend school",
              steps: [
                ["State the right to education for every child.", "Right side.", "A1"],
                ["State the parental duty to send children to school.", "Duty side.", "A1"],
              ],
            }),
            q1(
              "hist10a-rights-23",
              "advanced",
              "Assess the importance of civic education in helping Kenyans enjoy and defend their rights.",
              mcq(
                [
                  "Civic education has no value",
                  "It empowers citizens to know their rights, use legal remedies and participate in democracy, making rights real rather than paper promises",
                  "Only lawyers need to know rights",
                  "Rights protect themselves without citizen awareness",
                ],
                1,
              ),
              "Civic education makes rights real by informing citizens who can then use legal remedies and participate",
              ["Knowledge of rights enables their use.", "Civic education empowers participation."],
            ),
          ],
        }),
      ],
    },
  ],
};
