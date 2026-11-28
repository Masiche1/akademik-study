import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 History and Citizenship, Strand 2: Themes in African
 * History and Citizenship. Sub-strands: Human Developments in Africa;
 * African Civilisations up to 19th Century; Colonization of Africa. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const developmentTable = table(
  ["Period", "Key development"],
  [
    [
      "Palaeolithic (Old Stone Age)",
      "Hunting and gathering; stone tools; early humans in Africa",
    ],
    [
      "Neolithic (New Stone Age)",
      "Domestication of plants and animals; settled farming",
    ],
    [
      "Iron Age",
      "Iron tools and weapons spread across Africa; farming villages grow",
    ],
    ["Classical era", "Great civilisations: Egypt, Nubia, Aksum, Ghana, Mali"],
    [
      "Medieval to early modern",
      "Trade networks, city-states and kingdoms across the continent",
    ],
  ],
  "Major stages of human development in Africa",
);

const civilisationTable = table(
  ["Civilisation", "Region", "Achievements"],
  [
    [
      "Egypt",
      "Nile Valley, North Africa",
      "Pyramids, hieroglyphics, calendar, medicine",
    ],
    [
      "Nubia (Kush)",
      "Upper Nile, Sudan",
      "Ironworking, trade with Egypt, pyramids of Meroe",
    ],
    [
      "Aksum",
      "Ethiopia/Eritrea",
      "Stone monoliths, coinage, early Christian kingdom",
    ],
    [
      "Ghana Empire",
      "West Africa",
      "Gold and salt trade, organised administration",
    ],
    [
      "Mali Empire",
      "West Africa",
      "Wealth of Mansa Musa, Timbuktu centres of learning",
    ],
    [
      "Great Zimbabwe",
      "Southern Africa",
      "Stone enclosures, gold trade, advanced building",
    ],
  ],
  "Great African civilisations before the 19th century",
);

const colonisationFlow = flow(
  "How Africa was colonised",
  [
    [
      "15th-19th century trade",
      "Europeans trade along the coast for gold, ivory, spices and people.",
    ],
    [
      "Exploration inland",
      "Missions, explorers and trading companies push into the interior.",
    ],
    [
      "Berlin Conference 1884-85",
      "European powers divide Africa without consulting Africans.",
    ],
    [
      "Military conquest",
      "Colonial powers defeat African states through superior weapons and tactics.",
    ],
    [
      "Colonial rule",
      "Territories become colonies or protectorates run for European benefit.",
    ],
  ],
  {
    caption:
      "Colonisation combined trade, exploration, diplomacy and military force.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Themes in African History and Citizenship                    */
/* ------------------------------------------------------------------ */

export const africanHistory: StrandSeed = {
  slug: "themes-in-african-history-and-citizenship",
  title: "Themes in African History and Citizenship",
  subStrands: [
    {
      slug: "human-developments-in-africa",
      title: "Human Developments in Africa",
      description:
        "Trace human development in Africa from the Stone Age through the Iron Age to early civilisations.",
      concepts: [
        makeConcept({
          slug: "human-development-in-africa",
          title: "Human development in Africa",
          summary:
            "Describe the stages of human development in Africa — Stone Age, Neolithic, Iron Age and early states.",
          lesson: {
            objectives: [
              "Outline the stages of human development in Africa",
              "Distinguish the Palaeolithic, Neolithic and Iron Ages",
              "Explain the significance of early African civilisations",
            ],
            explanation: [
              "Africa is the cradle of humankind — the earliest human ancestors and the oldest stone tools have been found on the continent. Human development in Africa is traced through the Stone Age. In the Palaeolithic (Old Stone Age), early humans lived by hunting and gathering and made stone tools. Groups moved constantly in search of food.",
              "The Neolithic (New Stone Age) brought a revolution: people domesticated plants and animals and began farming and herding. This allowed them to settle in one place, build permanent homes, store food and grow populations. Villages appeared, and with them new crafts such as pottery.",
              "The Iron Age followed, when knowledge of ironworking spread across Africa. Iron tools were stronger than stone or bronze, making farming more efficient and enabling better weapons. Iron Age communities organised into villages and small states, traded with neighbours, and developed more complex societies.",
              "These stages laid the foundation for Africa's classical civilisations — Egypt on the Nile, Nubia to the south, Aksum in the Horn, and later the empires of Ghana, Mali and Great Zimbabwe. Each built on earlier achievements: farming surpluses supported cities, trade created wealth, and writing and administration managed growing populations.",
            ],
            keyFacts: [
              {
                title: "Palaeolithic",
                statement: "Old Stone Age: hunting, gathering, stone tools.",
              },
              {
                title: "Neolithic",
                statement: "New Stone Age: farming, herding, settled villages.",
              },
              {
                title: "Iron Age",
                statement:
                  "Iron tools and weapons spread; larger villages and states.",
              },
              {
                title: "Cradle of humankind",
                statement:
                  "The earliest human ancestors and stone tools are found in Africa.",
              },
            ],
            workedExample: {
              problem:
                "A community grows crops, keeps cattle and lives in permanent mud houses. Which stage of development does this describe?",
              steps: [
                "Farming and herding began in the Neolithic (New Stone Age).",
                "Permanent houses show settled life, which the Neolithic made possible.",
              ],
              answer: "The Neolithic (New Stone Age)",
            },
            commonMistakes: [
              "Confusing the Palaeolithic (hunting-gathering) with the Neolithic (farming)",
              "Thinking iron came before farming — farming began in the Neolithic, iron in the Iron Age",
              "Believing civilisation began in Europe — Africa's civilisations predate many European ones",
            ],
            realLifeLink:
              "The discovery of early human fossils and stone tools at sites like Lake Turkana in Kenya confirms what scientists call the 'cradle of humankind' — Africa's deep history is still being uncovered today.",
            diagrams: [developmentTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Palaeolithic",
              statement: "Old Stone Age — hunting, gathering, stone tools.",
            },
            {
              kind: "convention",
              title: "Neolithic",
              statement: "New Stone Age — farming, herding, settled villages.",
            },
            {
              kind: "convention",
              title: "Iron Age",
              statement:
                "Iron tools spread; larger communities and early states.",
            },
            {
              kind: "property",
              title: "Cradle of humankind",
              statement:
                "Africa is where the earliest humans and tools originated.",
            },
          ],
          questions: [
            vq({
              key: "hc10-dev-1",
              difficulty: "foundation",
              prompt:
                "During which stage did humans first begin farming and herding animals?",
              answer: mcq(
                ["Palaeolithic", "Neolithic", "Iron Age", "Classical era"],
                1,
              ),
              finalAnswer: "Neolithic",
              steps: [
                s(
                  "Farming and herding began in the Neolithic",
                  "Recall the stages.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dev-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Age", "Main feature"],
                [
                  ["Palaeolithic", "Hunting and gathering"],
                  ["?", "Iron tools and weapons"],
                  ["Neolithic", "Farming and herding"],
                ],
              ),
              answer: mcq(
                ["Palaeolithic", "Iron Age", "Classical era", "Medieval"],
                1,
              ),
              finalAnswer: "Iron Age",
              steps: [
                s(
                  "Iron tools define the Iron Age",
                  "Match age to feature.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dev-3",
              difficulty: "standard",
              prompt:
                "Explain two ways in which the Neolithic Revolution changed human life in Africa.",
              answer: text(
                "people could grow food instead of only hunting and gathering, so they settled in permanent villages; food surpluses allowed populations to grow and freed some people for crafts and leadership",
                "settled farming replaced nomadic hunting; surpluses supported larger populations and specialisation",
              ),
              finalAnswer:
                "Farming allowed settlement and food storage; surpluses supported larger populations and specialisation",
              steps: [
                s(
                  "Explain settlement",
                  "Permanent villages from farming.",
                  "B1",
                ),
                s(
                  "Explain population/specialisation",
                  "Surpluses freed people for other work.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dev-4",
              difficulty: "standard",
              prompt:
                "Why is Africa called the 'cradle of humankind'? Give one piece of evidence.",
              answer: text(
                "because the earliest human ancestors and the oldest stone tools have been found in Africa; e.g. fossils and tools discovered at sites like Lake Turkana, Kenya",
                "earliest human fossils and stone tools found in Africa, e.g. Lake Turkana",
              ),
              finalAnswer:
                "Earliest human ancestors and oldest stone tools are found in Africa, e.g. at Lake Turkana",
              steps: [
                s("State the claim", "Africa = origin of humankind.", "B1"),
                s(
                  "Give evidence",
                  "Fossils/tools at sites like Lake Turkana.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dev-5",
              difficulty: "advanced",
              prompt:
                "Discuss how the development of iron technology contributed to the growth of early African states.",
              answer: text(
                "iron tools made farming more productive and weapons stronger; stronger economies supported larger populations, trade and administration, allowing communities to organise into villages and states with leaders, trade networks and defence",
                "iron improved farming and weapons, enabling larger populations, trade and organised states",
              ),
              finalAnswer:
                "Iron technology boosted farming and defence, enabling larger populations, trade and organised states",
              steps: [
                s(
                  "Explain the technological effect",
                  "Better tools and weapons.",
                  "M1",
                ),
                s(
                  "Explain the social effect",
                  "Larger states, trade, administration.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "african-civilisations-up-to-19th-century",
      title: "African Civilisations up to 19th Century",
      description:
        "Study the great African civilisations — Egypt, Nubia, Aksum, Ghana, Mali and Great Zimbabwe — and their achievements.",
      concepts: [
        makeConcept({
          slug: "great-african-civilisations",
          title: "Great African civilisations",
          summary:
            "Describe the achievements of Egypt, Nubia, Aksum, Ghana, Mali and Great Zimbabwe before the 19th century.",
          lesson: {
            objectives: [
              "Identify the major African civilisations and their regions",
              "Describe their key achievements",
              "Explain what these civilisations tell us about African history",
            ],
            explanation: [
              "Long before European contact, Africa had advanced civilisations. Ancient Egypt, on the Nile, built the pyramids, developed hieroglyphic writing, a calendar and early medicine — achievements that still impress the world. To its south, Nubia (Kush) was a major power that conquered Egypt itself and produced iron and its own pyramids at Meroe.",
              "In the Horn of Africa, the kingdom of Aksum (in modern Ethiopia/Eritrea) built massive stone obelisks, minted its own coins and became one of the first states to adopt Christianity. In West Africa, the Ghana Empire grew rich on gold and salt trade, with organised taxation and administration.",
              "The Mali Empire, under rulers like Mansa Musa, became one of the richest states in history — his pilgrimage to Mecca distributed so much gold it reportedly depressed its price in Cairo. Mali's city of Timbuktu became a centre of learning with famous universities. Further south, Great Zimbabwe's stone enclosures show sophisticated building without mortar, testifying to a wealthy trading kingdom.",
              "These civilisations prove that Africa had complex, wealthy and innovative societies — not the 'primitive' image later created to justify colonialism. Their achievements in building, writing, trade, governance and learning are a source of pride and evidence that African history is rich and ancient.",
            ],
            keyFacts: [
              {
                title: "Egypt",
                statement: "Pyramids, hieroglyphics, calendar — Nile Valley.",
              },
              {
                title: "Nubia/Kush",
                statement: "Conquered Egypt; ironworking; pyramids of Meroe.",
              },
              {
                title: "Mali",
                statement: "Mansa Musa's wealth; Timbuktu centres of learning.",
              },
              {
                title: "Great Zimbabwe",
                statement: "Stone enclosures; gold trade; advanced building.",
              },
            ],
            workedExample: {
              problem:
                "Which African civilisation is famous for the stone ruins with the same name, built without mortar and associated with gold trading?",
              steps: [
                "The ruins are called Great Zimbabwe.",
                "They are in southern Africa and were the centre of a wealthy trading kingdom.",
              ],
              answer: "Great Zimbabwe",
            },
            commonMistakes: [
              "Thinking Africa had no civilisations before Europeans arrived",
              "Confusing Ghana Empire (West Africa) with modern Ghana the country",
              "Forgetting that Egypt itself was conquered by Nubia (Kush)",
              "Thinking Great Zimbabwe's walls were built with mortar — they were mortarless",
            ],
            realLifeLink:
              "The ruins of Great Zimbabwe are a UNESCO World Heritage site and a national symbol of Zimbabwe — proof that African civilisation built monumental stone architecture centuries before colonialism.",
            diagrams: [civilisationTable],
          },
          principles: [
            {
              kind: "property",
              title: "Egypt",
              statement: "Pyramids, hieroglyphics, calendar — Nile Valley.",
            },
            {
              kind: "property",
              title: "Nubia/Kush",
              statement: "Conquered Egypt; ironworking; Meroe pyramids.",
            },
            {
              kind: "property",
              title: "Mali",
              statement: "Mansa Musa; Timbuktu learning centres.",
            },
            {
              kind: "property",
              title: "Great Zimbabwe",
              statement: "Mortarless stone enclosures; gold trade.",
            },
          ],
          questions: [
            vq({
              key: "hc10-civ-1",
              difficulty: "foundation",
              prompt:
                "Which West African empire was famous for the wealth of Mansa Musa and the learning centres of Timbuktu?",
              answer: mcq(
                ["Ghana Empire", "Mali Empire", "Aksum", "Great Zimbabwe"],
                1,
              ),
              finalAnswer: "Mali Empire",
              steps: [
                s(
                  "Mansa Musa and Timbuktu belong to Mali",
                  "Recall the empires.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-civ-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Civilisation", "Region"],
                [
                  ["Egypt", "Nile Valley"],
                  ["Aksum", "?"],
                  ["Great Zimbabwe", "Southern Africa"],
                ],
              ),
              answer: mcq(
                [
                  "West Africa",
                  "Horn of Africa (Ethiopia/Eritrea)",
                  "Central Africa",
                  "North Africa only",
                ],
                1,
              ),
              finalAnswer: "Horn of Africa (Ethiopia/Eritrea)",
              steps: [
                s(
                  "Aksum was in the Horn of Africa",
                  "Recall the regions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-civ-3",
              difficulty: "standard",
              prompt: "Give two achievements of ancient Egyptian civilisation.",
              answer: text(
                "e.g. building the pyramids; developing hieroglyphic writing; creating a calendar; advances in medicine",
                "any two of pyramids, hieroglyphics, calendar, medicine",
              ),
              finalAnswer:
                "Two achievements, e.g. pyramids and hieroglyphic writing",
              steps: [
                s("Give one correct achievement", "Pyramids or writing.", "B1"),
                s(
                  "Give a second correct achievement",
                  "Calendar or medicine.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-civ-4",
              difficulty: "standard",
              prompt: "Explain how the Ghana and Mali empires grew wealthy.",
              answer: text(
                "they controlled the trans-Saharan trade in gold and salt, taxing the goods that passed through their territories; Mali's ruler Mansa Musa became famous for his pilgrimage that displayed enormous wealth",
                "gold and salt trade taxed by the empires; Mansa Musa's wealth",
              ),
              finalAnswer:
                "They taxed the gold and salt trade across the Sahara; Mansa Musa's pilgrimage showed Mali's wealth",
              steps: [
                s("Identify the trade goods", "Gold and salt.", "B1"),
                s("Explain the wealth mechanism", "Taxation of trade.", "B1"),
              ],
            }),
            vq({
              key: "hc10-civ-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the significance of African civilisations for understanding African history.",
              answer: text(
                "they disprove the colonial myth of a primitive Africa; they show Africans built complex states with advanced technology, writing, trade and governance; and they demonstrate that African history is ancient, diverse and civilised",
                "they disprove the 'primitive Africa' myth and show advanced African achievement",
              ),
              finalAnswer:
                "They disprove myths of primitive Africa, showing advanced technology, trade and governance in African history",
              steps: [
                s(
                  "State the myth challenged",
                  "Primitive Africa stereotype.",
                  "M1",
                ),
                s(
                  "State the evidence",
                  "Advanced technology, trade, governance.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "colonization-of-africa",
      title: "Colonization of Africa",
      description:
        "Understand how and why Africa was colonised, the methods used, and its consequences.",
      concepts: [
        makeConcept({
          slug: "colonization-of-africa",
          title: "The colonization of Africa",
          summary:
            "Explain the causes of colonisation, the methods used and its effects on African societies.",
          lesson: {
            objectives: [
              "Explain the causes of the scramble for Africa",
              "Describe the methods of colonisation",
              "Discuss the effects of colonisation on African societies",
            ],
            explanation: [
              "Colonisation is the taking and control of one territory by another power. In Africa, colonisation accelerated after the Berlin Conference of 1884-85, where European powers divided the continent into zones of influence without consulting Africans. By 1900 almost the entire continent was under European rule.",
              "Several motives drove colonisation. Economic motives included the search for raw materials — minerals, rubber, ivory, palm oil — and new markets for European goods. Strategic motives included securing coaling stations and trade routes, especially after the Suez Canal opened. Political motives included national rivalry between European powers, each wanting colonies to match its rivals.",
              "Methods varied. Some territories were taken by military conquest — superior weapons like Maxim guns gave Europeans decisive advantages. Others were acquired through treaties signed with African leaders who often did not understand they were surrendering sovereignty. Chartered companies like the British South Africa Company administered some regions, while 'protectorates' were established over others.",
              "Colonisation had devastating effects. African economies were reorganised to serve European needs — growing cash crops instead of food, mining minerals for export. Traditional political systems were undermined or destroyed. Forced labour, heavy taxation and land alienation caused hardship. Boundaries drawn by Europeans ignored ethnic and linguistic realities, creating problems that persist today. Resistance was widespread but most African states lacked the weapons to defeat colonial powers.",
            ],
            keyFacts: [
              {
                title: "Berlin Conference",
                statement: "1884-85 divided Africa without African consent.",
              },
              {
                title: "Motives",
                statement:
                  "Raw materials, markets, strategic routes, national rivalry.",
              },
              {
                title: "Methods",
                statement:
                  "Military conquest, treaties, chartered companies, protectorates.",
              },
              {
                title: "Effects",
                statement:
                  "Economic exploitation, destroyed polities, artificial boundaries.",
              },
            ],
            workedExample: {
              problem:
                "A European power signs a treaty with an African chief who cannot read, giving control of his land to the power 'for protection'. What method of colonisation is this, and what is the problem?",
              steps: [
                "This is acquisition through a treaty.",
                "The problem: the chief may not understand he is surrendering sovereignty; treaties were often signed under deception or pressure.",
              ],
              answer:
                "Treaty-based colonisation; the treaty may have been signed without the chief's full understanding or consent.",
            },
            commonMistakes: [
              "Thinking Africans offered no resistance — resistance was widespread but outmatched",
              "Believing boundaries were drawn to match ethnic groups — they were drawn by Europeans for their convenience",
              "Forgetting economic motives — raw materials and markets were central",
              "Assuming colonisation ended quickly — most of Africa was only freed in the 1950s-60s",
            ],
            realLifeLink:
              "The borders of many African countries today follow colonial-era lines, not ethnic ones — which is why some ethnic groups are split across two countries, a source of tension and conflict in places like the Great Lakes region.",
            diagrams: [colonisationFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Berlin Conference",
              statement:
                "1884-85 divided Africa into European zones of influence.",
            },
            {
              kind: "definition",
              title: "Colonisation",
              statement:
                "The taking and control of one territory by another power.",
            },
            {
              kind: "property",
              title: "Motives",
              statement:
                "Raw materials, markets, strategic routes, national rivalry.",
            },
            {
              kind: "property",
              title: "Effects",
              statement:
                "Economic exploitation, destroyed political systems, artificial boundaries.",
            },
          ],
          questions: [
            vq({
              key: "hc10-colz-1",
              difficulty: "foundation",
              prompt:
                "Which conference divided Africa among European powers in 1884-85?",
              answer: mcq(
                [
                  "Versailles Conference",
                  "Berlin Conference",
                  "Bandung Conference",
                  "Algiers Conference",
                ],
                1,
              ),
              finalAnswer: "Berlin Conference",
              steps: [
                s(
                  "The Berlin Conference divided Africa",
                  "Recall the event.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-colz-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Motive", "Example"],
                [
                  ["Economic", "Raw materials and markets"],
                  ["Strategic", "?"],
                  ["Political", "National rivalry"],
                ],
              ),
              answer: mcq(
                [
                  "Raw materials only",
                  "Coaling stations and trade routes",
                  "Spread of Christianity only",
                  "Population pressure",
                ],
                1,
              ),
              finalAnswer: "Coaling stations and trade routes",
              steps: [
                s(
                  "Strategic motives included coaling stations and routes",
                  "Recall the motives.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-colz-3",
              difficulty: "standard",
              prompt:
                "Name two methods European powers used to colonise African territories.",
              answer: text(
                "military conquest using superior weapons, and treaties signed with African leaders; also chartered companies and protectorates",
                "military conquest and treaties (or chartered companies/protectorates)",
              ),
              finalAnswer:
                "Military conquest and treaties (or chartered companies/protectorates)",
              steps: [
                s("Give one correct method", "Conquest or treaty.", "B1"),
                s(
                  "Give a second correct method",
                  "Company or protectorate.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-colz-4",
              difficulty: "standard",
              prompt:
                "Explain two negative effects of colonisation on African economies.",
              answer: text(
                "African economies were reorganised to produce cash crops and minerals for export instead of food for local needs; heavy taxation and forced labour extracted wealth from Africans to Europe",
                "cash-crop/mineral economies for export; taxation and forced labour extracted wealth",
              ),
              finalAnswer:
                "Economies were geared to export raw materials; taxation and forced labour drained wealth",
              steps: [
                s(
                  "Explain the economic restructuring",
                  "Export crops/minerals vs food.",
                  "B1",
                ),
                s(
                  "Explain the extraction",
                  "Taxation and forced labour.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-colz-5",
              difficulty: "advanced",
              prompt:
                "Discuss why the borders drawn during colonisation continue to cause problems in Africa today.",
              answer: text(
                "European powers drew boundaries for their own convenience, ignoring ethnic, linguistic and cultural groups; this split communities across countries, creating minorities in neighbouring states and fuelling disputes over land, resources and identity that persist today",
                "boundaries ignored ethnic groups, splitting communities and fuelling lasting disputes",
              ),
              finalAnswer:
                "Colonial boundaries ignored ethnic realities, splitting communities and causing lasting disputes",
              steps: [
                s(
                  "Explain how boundaries were drawn",
                  "For European convenience.",
                  "M1",
                ),
                s(
                  "Explain the modern consequence",
                  "Split communities, disputes.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
