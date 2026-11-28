import type { StrandSeed } from "../../types.ts";
import { flow, makeConcept, mcq, q1, bq, table, text } from "../../_bulk.ts";

/* KICD Grade 6 Social Studies (Upper Primary), expansion strand C.
 * Strand: Kenya in the World and Peaceful Society. Covers Kenya's
 * foreign policy and relations with other countries, international
 * organisations such as the UN and African Union, challenges facing
 * Kenya such as unemployment, corruption and drug abuse, and
 * peacebuilding and conflict resolution. Kenyan context throughout.
 * Strands "our-country-kenya", "economy-population-and-safety" and
 * "democracy-history-rights-and-mapping" already cover national
 * facts, trade/EAC basics, government, rights and history, so this
 * strand avoids repeating those topics. */

const foreignPolicyFlow = flow(
  "How Kenya conducts foreign relations",
  [
    [
      "Policy",
      "Kenya sets goals like peace, trade, investment and regional stability.",
    ],
    ["Diplomacy", "Embassies, ambassadors and talks build friendly relations."],
    ["Agreements", "Treaties and trade deals are signed with other countries."],
    [
      "Organisations",
      "Kenya works through the UN, AU, IGAD and the Commonwealth.",
    ],
  ],
  { caption: "Foreign policy in action" },
);

const orgTable = table(
  ["Organisation", "What it does", "Kenya's role"],
  [
    [
      "United Nations (UN)",
      "Keeps world peace, helps refugees, fights disease",
      "Founding member; sends peacekeepers",
    ],
    [
      "African Union (AU)",
      "Promotes unity, development and peace in Africa",
      "Member state and host of the African headquarters in Nairobi",
    ],
    [
      "IGAD",
      "Cooperation among Horn of Africa countries",
      "Member handling drought and security issues",
    ],
    [
      "Commonwealth",
      "Club of countries once linked to Britain",
      "Member sharing trade, education and sports links",
    ],
    [
      "World Health Organisation",
      "Fights diseases and improves health worldwide",
      "Member; works on HIV/AIDS and health programmes",
    ],
  ],
  "Major international organisations Kenya belongs to",
);

const challengesTable = table(
  ["Challenge", "What it means", "Possible response"],
  [
    [
      "Youth unemployment",
      "Many school leavers cannot find jobs",
      "Skills training, entrepreneurship, job creation",
    ],
    [
      "Corruption",
      "Stealing or abusing public resources",
      "Strong laws, honest leaders, public reporting",
    ],
    [
      "Drug and substance abuse",
      "Misuse of alcohol, bhang and hard drugs",
      "Counselling, awareness campaigns, law enforcement",
    ],
    [
      "Poverty",
      "Many families lack enough food, money or shelter",
      "Development projects, social support, job creation",
    ],
  ],
  "Challenges facing Kenya and ways to respond",
);

const peaceFlow = flow(
  "Steps in resolving a conflict peacefully",
  [
    ["Identify", "Understand what caused the disagreement."],
    ["Talk", "Meet and listen to each side's point of view."],
    ["Mediate", "A neutral person helps both sides agree."],
    ["Agree", "Both sides accept a fair solution and shake hands."],
    ["Reconcile", "Repair the relationship and prevent future conflict."],
  ],
  { caption: "Peaceful conflict resolution" },
);

/* ------------------------------------------------------------------ */
/* Strand: Kenya in the World and Peaceful Society                     */
/* ------------------------------------------------------------------ */

export const socialStudies6ExpandC: StrandSeed = {
  slug: "kenya-in-the-world-and-peace",
  title: "Kenya in the World and Peaceful Society",
  subStrands: [
    {
      slug: "kenya-foreign-relations-and-organisations",
      title: "Kenya's Foreign Relations and International Organisations",
      description:
        "Explore Kenya's foreign policy, diplomacy, treaties and membership of bodies such as the UN, African Union and Commonwealth.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kenya-foreign-policy-and-diplomacy",
          title: "Kenya's foreign policy and diplomacy",
          summary:
            "Define foreign policy, explain Kenya's goals in world affairs and describe how embassies, ambassadors and treaties build relations.",
          lesson: {
            objectives: [
              "Define foreign policy and diplomacy",
              "List Kenya's main foreign policy goals",
              "Explain the roles of embassies, ambassadors and treaties",
            ],
            explanation: [
              "Foreign policy is the set of rules and plans a country uses when dealing with other countries. Kenya's foreign policy aims to promote peace, attract trade and investment, strengthen regional cooperation in East Africa and support African unity.",
              "Diplomacy is the art of conducting relations between countries through talks, negotiations and agreements. Diplomats represent their country abroad. Kenya has an embassy in many capital cities, such as Washington DC, London, Beijing and Pretoria. An ambassador is the chief diplomat who heads an embassy.",
              "Kenya signs treaties — formal written agreements — with other countries. These cover trade, transport, security and cultural exchange. Kenya also belongs to international organisations so it can solve problems together with other nations instead of acting alone.",
              "Kenya's foreign policy must balance national interests with being a good neighbour. As a member of the East African Community, the African Union and the United Nations, Kenya works with neighbours and the wider world to keep peace, fight disease and create jobs.",
            ],
            keyFacts: [
              {
                title: "Foreign policy",
                statement: "A country's plan for dealing with other nations.",
              },
              {
                title: "Diplomacy",
                statement:
                  "Conducting relations through talks and negotiations.",
              },
              {
                title: "Ambassador",
                statement: "Chief diplomat heading an embassy abroad.",
              },
              {
                title: "Treaty",
                statement: "Formal written agreement between countries.",
              },
              {
                title: "Goals",
                statement: "Peace, trade, investment and regional cooperation.",
              },
            ],
            workedExample: {
              problem:
                "What is the role of a Kenyan ambassador in a foreign capital?",
              steps: [
                "An ambassador is Kenya's chief representative in that country.",
                "They hold talks, protect Kenyan citizens and promote trade and friendship.",
              ],
              answer:
                "To represent Kenya, build relations and protect Kenyan interests abroad",
            },
            commonMistakes: [
              "Confusing an embassy (the building/mission) with an ambassador (the person)",
              "Thinking foreign policy only concerns war — it covers trade, culture and development too",
              "Believing Kenya acts alone — it works through organisations like the UN and AU",
            ],
            realLifeLink:
              "Kenya's Ministry of Foreign Affairs is led by the Cabinet Secretary for Foreign Affairs, and Kenyan embassies help citizens abroad get passports, visas and emergency help.",
            diagrams: [foreignPolicyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Foreign policy",
              statement:
                "The plan a country follows when dealing with other countries.",
            },
            {
              kind: "definition",
              title: "Diplomacy",
              statement:
                "The practice of building relations through peaceful talks and agreements.",
            },
            {
              kind: "principle",
              title: "Mutual benefit",
              statement:
                "Kenya's foreign policy seeks peace, trade and cooperation that benefit all sides.",
            },
          ],
          questions: [
            q1(
              "ss6c-fp-01",
              "foundation",
              "Foreign policy is:",
              mcq(
                [
                  "A plan for dealing with other countries",
                  "A law against foreigners",
                  "A type of election",
                  "A national holiday",
                ],
                0,
              ),
              "A plan for dealing with other countries",
              ["Recall the definition of foreign policy."],
            ),
            q1(
              "ss6c-fp-02",
              "foundation",
              "Diplomacy means:",
              mcq(
                [
                  "Fighting foreign armies",
                  "Conducting relations through talks and negotiations",
                  "Selling goods abroad only",
                  "Building walls at borders",
                ],
                1,
              ),
              "Conducting relations through talks and negotiations",
              ["Diplomacy is peaceful negotiation between countries."],
            ),
            q1(
              "ss6c-fp-03",
              "foundation",
              "An ambassador is:",
              mcq(
                [
                  "A soldier posted abroad",
                  "A country's chief diplomat in a foreign country",
                  "A foreign tourist",
                  "A trade union leader",
                ],
                1,
              ),
              "A country's chief diplomat in a foreign country",
              ["Ambassadors head embassies abroad."],
            ),
            q1(
              "ss6c-fp-04",
              "foundation",
              "An embassy is best described as:",
              mcq(
                [
                  "A Kenyan government office in a foreign country",
                  "A hotel for tourists",
                  "A military base",
                  "A type of currency",
                ],
                0,
              ),
              "A Kenyan government office in a foreign country",
              ["Embassies represent Kenya abroad."],
            ),
            q1(
              "ss6c-fp-05",
              "foundation",
              "A treaty is:",
              mcq(
                [
                  "A war between countries",
                  "A formal written agreement between countries",
                  "A type of flag",
                  "A football competition",
                ],
                1,
              ),
              "A formal written agreement between countries",
              ["Treaties are binding agreements between nations."],
            ),
            q1(
              "ss6c-fp-06",
              "foundation",
              "Which is a goal of Kenya's foreign policy?",
              mcq(
                [
                  "To invade neighbouring countries",
                  "To promote peace, trade and regional cooperation",
                  "To stop all exports",
                  "To refuse all foreign visitors",
                ],
                1,
              ),
              "To promote peace, trade and regional cooperation",
              ["Kenya seeks friendly, mutually beneficial relations."],
            ),
            q1(
              "ss6c-fp-07",
              "foundation",
              "Which country hosts a Kenyan embassy in its capital city?",
              mcq(["Nairobi", "London", "Nakuru", "Kisumu"], 1),
              "London",
              [
                "Kenya has embassies in capitals like London, Washington and Beijing.",
              ],
            ),
            q1(
              "ss6c-fp-08",
              "foundation",
              "Diplomats mostly work to:",
              mcq(
                [
                  "Start wars",
                  "Build and maintain peaceful relations",
                  "Collect taxes",
                  "Teach in schools",
                ],
                1,
              ),
              "Build and maintain peaceful relations",
              ["Diplomacy is about peaceful relations."],
            ),
            q1(
              "ss6c-fp-09",
              "standard",
              "Why does Kenya sign treaties with other countries?",
              mcq(
                [
                  "To increase trade, security and cultural exchange",
                  "To increase taxes on citizens",
                  "To copy foreign laws blindly",
                  "To avoid all contact with neighbours",
                ],
                0,
              ),
              "To increase trade, security and cultural exchange",
              ["Treaties create cooperation that benefits Kenya."],
            ),
            q1(
              "ss6c-fp-10",
              "standard",
              "Kenya's foreign policy must balance national interests with:",
              mcq(
                [
                  "Being a good neighbour and member of organisations",
                  "Ignoring all other countries",
                  "Copying every foreign rule",
                  "Keeping all information secret",
                ],
                0,
              ),
              "Being a good neighbour and member of organisations",
              ["Foreign policy balances self-interest with cooperation."],
            ),
            q1(
              "ss6c-fp-11",
              "standard",
              "Which body in Kenya mainly handles foreign affairs?",
              mcq(
                [
                  "The Ministry of Foreign Affairs",
                  "The Ministry of Health",
                  "The Ministry of Education",
                  "The Ministry of Sports",
                ],
                0,
              ),
              "The Ministry of Foreign Affairs",
              ["Foreign affairs is managed by a dedicated ministry."],
            ),
            q1(
              "ss6c-fp-12",
              "standard",
              "Kenyan citizens abroad who lose passports can usually get help from:",
              mcq(
                [
                  "The Kenyan embassy or consulate",
                  "The local police station",
                  "A random hotel",
                  "The Kenyan media only",
                ],
                0,
              ),
              "The Kenyan embassy or consulate",
              ["Embassies assist citizens overseas."],
            ),
            q1(
              "ss6c-fp-13",
              "standard",
              "How does membership in organisations like the UN help Kenya?",
              mcq(
                [
                  "Kenya can solve problems together with other nations",
                  "Kenya must give up its sovereignty",
                  "Other countries rule Kenya",
                  "Kenya cannot trade with anyone",
                ],
                0,
              ),
              "Kenya can solve problems together with other nations",
              ["Organisations pool resources and share solutions."],
            ),
            q1(
              "ss6c-fp-14",
              "advanced",
              "Compare an ambassador and an embassy.",
              text([
                "an ambassador is the person leading the mission while an embassy is the building or office where diplomats work",
                "ambassador is the chief diplomat; embassy is the office representing the country abroad",
                "the ambassador is a person, the embassy is the place",
              ]),
              "An ambassador is the chief diplomat (a person) while an embassy is the office or building abroad",
              ["Must contrast person and place.", "Clear distinction."],
            ),
            q1(
              "ss6c-fp-15",
              "standard",
              "Why is attracting foreign investment important to Kenya's foreign policy?",
              mcq(
                [
                  "It creates jobs and helps the economy grow",
                  "It makes Kenyans poorer",
                  "It ends all trade",
                  "It forces citizens to emigrate",
                ],
                0,
              ),
              "It creates jobs and helps the economy grow",
              ["Investment brings money, jobs and development."],
            ),
            q1(
              "ss6c-fp-16",
              "standard",
              "Which of these is NOT a typical goal of Kenya's foreign policy?",
              mcq(
                [
                  "Promoting regional stability in East Africa",
                  "Attracting investment and trade",
                  "Starting a war with neighbours",
                  "Strengthening ties with African countries",
                ],
                2,
              ),
              "Starting a war with neighbours",
              ["Kenya seeks peace, not war."],
            ),
            bq({
              key: "ss6c-fp-17",
              difficulty: "advanced",
              prompt:
                "Explain three ways diplomacy helps Kenya relate to other countries.",
              answer: text([
                "talks prevent conflicts, treaties create trade and cooperation, and embassies protect and help Kenyan citizens abroad",
                "negotiations build peace, agreements open markets and diplomats support Kenyans overseas",
                "peaceful talks, signed treaties and embassy services for citizens",
              ]),
              finalAnswer:
                "Diplomacy builds peace, trade and protects citizens through talks, treaties and embassies",
              steps: [
                [
                  "Define diplomacy and its purpose.",
                  "Peaceful relations through talks.",
                  "B1",
                ],
                ["Give way one.", "Negotiations prevent conflicts.", "A1"],
                [
                  "Give two more ways.",
                  "Treaties/trade and embassy services for citizens.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid benefits of diplomacy."],
            }),
            q1(
              "ss6c-fp-18",
              "advanced",
              "Evaluate the claim: 'A country can have a successful foreign policy without any treaties.' Do you agree? Give two reasons.",
              text([
                "disagree because treaties formalise trade and security cooperation that informal talk cannot guarantee",
                "partly — talks help but written treaties give lasting, binding agreements",
                "treaties make relations stable and enforceable so foreign policy needs them",
              ]),
              "Disagree — treaties give binding, lasting agreements that informal talks cannot guarantee",
              [
                "Must weigh informal talks against formal agreements.",
                "Judgement with reasons.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "international-organisations",
          title: "International organisations",
          summary:
            "Describe the roles of the United Nations, African Union, IGAD, Commonwealth and other bodies Kenya belongs to.",
          lesson: {
            objectives: [
              "Identify major international organisations Kenya belongs to",
              "Explain the main role of each organisation",
              "Explain why countries join international organisations",
            ],
            explanation: [
              "The United Nations (UN) is the world's largest organisation, founded in 1945 to keep peace, help refugees, fight disease and promote human rights. Kenya is a founding member and has sent peacekeepers to troubled regions.",
              "The African Union (AU) was formed in 2002 to promote unity, development and peace across Africa. Its headquarters are in Addis Ababa, Ethiopia. Kenya is an active member and Nairobi hosts the UN Office at Nairobi (UNON), sometimes called the UN's African headquarters.",
              "IGAD (Intergovernmental Authority on Development) brings together countries of the Horn of Africa, including Kenya, to cooperate on drought, food security and security issues. The Commonwealth is a club of countries once linked to Britain, sharing trade, education, sport and democratic values.",
              "Other bodies matter too: the World Health Organisation fights disease, UNESCO promotes education and culture, and the World Trade Organisation handles global trade rules. Countries join these bodies because shared problems — disease, drought, terrorism, poverty — are easier to solve together.",
            ],
            keyFacts: [
              {
                title: "United Nations",
                statement:
                  "World body for peace, health, refugees and rights; Kenya is a founding member.",
              },
              {
                title: "African Union",
                statement:
                  "Promotes African unity and development; headquarters in Addis Ababa.",
              },
              {
                title: "UNON",
                statement: "UN Office at Nairobi, a major UN hub in Africa.",
              },
              {
                title: "IGAD",
                statement:
                  "Horn of Africa cooperation on drought and security.",
              },
              {
                title: "Commonwealth",
                statement:
                  "Club of nations sharing trade, education and sport.",
              },
            ],
            workedExample: {
              problem:
                "Why do countries join international organisations like the UN?",
              steps: [
                "Shared problems like disease, drought and conflict are hard to solve alone.",
                "Organisations pool money, experts and peacekeepers so members solve them together.",
              ],
              answer: "To cooperate and solve shared problems more effectively",
            },
            commonMistakes: [
              "Thinking the AU and the UN are the same body",
              "Believing joining organisations means losing independence — members keep sovereignty",
              "Confusing IGAD (Horn of Africa) with the EAC (East Africa)",
            ],
            realLifeLink:
              "UNON in Nairobi employs thousands of Kenyans and coordinates UN programmes across Africa, making Nairobi a hub of international diplomacy.",
            diagrams: [orgTable],
          },
          principles: [
            {
              kind: "definition",
              title: "International organisation",
              statement:
                "A body formed by many countries to cooperate on shared goals.",
            },
            {
              kind: "principle",
              title: "Collective action",
              statement:
                "Countries solve global problems better together than alone.",
            },
            {
              kind: "principle",
              title: "Membership",
              statement:
                "Member states keep their sovereignty while sharing resources and decisions.",
            },
          ],
          questions: [
            q1(
              "ss6c-org-01",
              "foundation",
              "The United Nations was mainly formed to:",
              mcq(
                [
                  "Run world elections",
                  "Keep peace and help countries cooperate",
                  "Sell African goods",
                  "Build sports stadiums",
                ],
                1,
              ),
              "Keep peace and help countries cooperate",
              ["The UN promotes peace and cooperation."],
            ),
            q1(
              "ss6c-org-02",
              "foundation",
              "Kenya's role in the United Nations includes:",
              mcq(
                [
                  "Sending peacekeepers and hosting UN offices",
                  "Leading all UN armies",
                  "Printing UN money alone",
                  "Choosing the UN secretary-general alone",
                ],
                0,
              ),
              "Sending peacekeepers and hosting UN offices",
              ["Kenya contributes peacekeepers and hosts UNON."],
            ),
            q1(
              "ss6c-org-03",
              "foundation",
              "The African Union (AU) was formed to promote:",
              mcq(
                [
                  "Unity, development and peace in Africa",
                  "Colonial rule again",
                  "Only football tournaments",
                  "Trade with America only",
                ],
                0,
              ),
              "Unity, development and peace in Africa",
              ["The AU works for African unity and progress."],
            ),
            q1(
              "ss6c-org-04",
              "foundation",
              "Where are the headquarters of the African Union?",
              mcq(["Nairobi", "Addis Ababa", "Kampala", "Dar es Salaam"], 1),
              "Addis Ababa",
              ["AU headquarters is in Addis Ababa, Ethiopia."],
            ),
            q1(
              "ss6c-org-05",
              "foundation",
              "UNON is located in:",
              mcq(["Mombasa", "Nairobi", "Kisumu", "Nakuru"], 1),
              "Nairobi",
              ["The UN Office at Nairobi is a major UN hub."],
            ),
            q1(
              "ss6c-org-06",
              "foundation",
              "IGAD mainly helps countries in which region?",
              mcq(
                [
                  "Southern Africa",
                  "The Horn of Africa",
                  "West Africa",
                  "North America",
                ],
                1,
              ),
              "The Horn of Africa",
              ["IGAD covers the Horn of Africa."],
            ),
            q1(
              "ss6c-org-07",
              "foundation",
              "The Commonwealth is a group of countries that share:",
              mcq(
                [
                  "The same currency only",
                  "Trade, education, sport and democratic values",
                  "One single government",
                  "A shared army",
                ],
                1,
              ),
              "Trade, education, sport and democratic values",
              ["The Commonwealth links former British territories."],
            ),
            q1(
              "ss6c-org-08",
              "foundation",
              "Which organisation fights diseases worldwide?",
              mcq(["UNESCO", "WHO", "FIFA", "OPEC"], 1),
              "WHO",
              ["WHO is the World Health Organisation."],
            ),
            q1(
              "ss6c-org-09",
              "standard",
              "Why do countries join international organisations?",
              mcq(
                [
                  "To solve shared problems like disease, drought and conflict together",
                  "To give up their independence",
                  "To avoid all trade",
                  "To stop talking to neighbours",
                ],
                0,
              ),
              "To solve shared problems like disease, drought and conflict together",
              ["Cooperation is more effective than acting alone."],
            ),
            q1(
              "ss6c-org-10",
              "standard",
              "Kenya is described as a 'founding member' of the UN. This means:",
              mcq(
                [
                  "Kenya joined the UN very recently",
                  "Kenya helped create the UN when it was formed",
                  "Kenya owns the UN",
                  "Kenya left and rejoined the UN",
                ],
                1,
              ),
              "Kenya helped create the UN when it was formed",
              ["Founding members helped establish the body in 1945."],
            ),
            q1(
              "ss6c-org-11",
              "standard",
              "IGAD helps Kenya mainly with issues of:",
              mcq(
                [
                  "Drought, food security and regional security",
                  "Olympic medals",
                  "Film production",
                  "Space exploration",
                ],
                0,
              ),
              "Drought, food security and regional security",
              ["IGAD addresses Horn of Africa challenges."],
            ),
            q1(
              "ss6c-org-12",
              "standard",
              "What does UNESCO mainly promote?",
              mcq(
                [
                  "Education, science and culture",
                  "Military alliances",
                  "Oil production",
                  "Border wars",
                ],
                0,
              ),
              "Education, science and culture",
              ["UNESCO protects and promotes learning and culture."],
            ),
            q1(
              "ss6c-org-13",
              "advanced",
              "Compare the UN and the AU.",
              text([
                "the UN is a world body for peace and cooperation while the AU focuses on unity and development in Africa only",
                "UN covers the whole world; AU covers African countries",
                "UN is global, AU is continental",
              ]),
              "The UN is a world organisation for peace and cooperation while the AU promotes unity and development within Africa",
              [
                "Must contrast global and continental scope.",
                "Clear comparison.",
              ],
            ),
            q1(
              "ss6c-org-14",
              "standard",
              "Hosting UNON in Nairobi benefits Kenya because:",
              mcq(
                [
                  "It brings jobs, investment and international attention",
                  "It forces Kenyans to speak only English",
                  "It ends all Kenyan exports",
                  "It makes Nairobi the only city in Africa",
                ],
                0,
              ),
              "It brings jobs, investment and international attention",
              ["UN agencies create jobs and boost Nairobi's status."],
            ),
            q1(
              "ss6c-org-15",
              "advanced",
              "Which statement about membership in international bodies is correct?",
              mcq(
                [
                  "Members keep their sovereignty while sharing decisions",
                  "Members give up all national laws",
                  "Members must adopt the same currency",
                  "Members cannot trade with outsiders",
                ],
                0,
              ),
              "Members keep their sovereignty while sharing decisions",
              ["Membership involves cooperation, not loss of independence."],
            ),
            bq({
              key: "ss6c-org-16",
              difficulty: "advanced",
              prompt:
                "Describe two ways international organisations help Kenya deal with challenges at home.",
              answer: text([
                "the WHO supports health programmes against diseases like HIV/AIDS and malaria while IGAD and the UN help with drought relief and peacekeeping",
                "health bodies fight disease and development bodies fund food, water and peace projects",
                "WHO for health and UN/IGAD for drought and security",
              ]),
              finalAnswer:
                "Organisations support health programmes and drought/peace efforts in Kenya",
              steps: [
                [
                  "Identify a health-related body.",
                  "WHO works on disease programmes.",
                  "B1",
                ],
                [
                  "Give first example.",
                  "HIV/AIDS, malaria or health funding.",
                  "A1",
                ],
                [
                  "Give second example.",
                  "Drought relief, peacekeeping or food security via UN/IGAD.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two valid examples of organisational support.",
              ],
            }),
            q1(
              "ss6c-org-17",
              "advanced",
              "Analyse why Nairobi is sometimes called a hub of international diplomacy in Africa.",
              text([
                "Nairobi hosts UNON and many embassies and regional offices so diplomats meet there and coordinate programmes",
                "it hosts major UN offices and regional headquarters making it a centre for talks and cooperation",
                "UNON and embassies make Nairobi a meeting point for African diplomacy",
              ]),
              "Nairobi hosts UNON and many regional and diplomatic offices, making it a centre for talks and cooperation",
              [
                "Must link Nairobi's institutions to its diplomatic role.",
                "Analysis with evidence.",
              ],
            ),
            q1(
              "ss6c-org-18",
              "advanced",
              "Evaluate: 'Kenya gains more from joining international organisations than it loses.' Do you agree? Give two reasons.",
              text([
                "agree because Kenya gets funding, expertise, peacekeeping roles and markets while giving little back except membership fees",
                "yes — organisations bring jobs, health programmes and diplomatic influence that outweigh costs",
                "membership costs are small compared with development and security benefits",
              ]),
              "Agree — the funding, expertise and influence Kenya gains outweigh the small costs of membership",
              ["Must weigh benefits against costs.", "Judgement with reasons."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "challenges-and-peacebuilding",
      title: "Challenges Facing Kenya and Peacebuilding",
      description:
        "Examine challenges such as youth unemployment, corruption, drug abuse and poverty, and learn how conflicts are resolved peacefully.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "challenges-facing-kenya",
          title: "Challenges facing Kenya",
          summary:
            "Identify major challenges such as unemployment, corruption, drug abuse and poverty, and suggest responses.",
          lesson: {
            objectives: [
              "Name major challenges facing Kenya",
              "Explain the causes and effects of each challenge",
              "Suggest ways Kenyans can respond",
            ],
            explanation: [
              "Youth unemployment is a major challenge: many school leavers finish education but cannot find formal jobs. This leads to idleness, frustration and sometimes crime. Responses include skills training, vocational courses, entrepreneurship and youth programmes like the Ajira Digital Programme.",
              "Corruption means stealing or abusing public resources for private gain. It steals money meant for schools, roads and hospitals, slows development and breeds injustice. Responses include strong anti-corruption laws, honest leadership, public reporting through bodies like the Ethics and Anti-Corruption Commission (EACC), and citizens refusing to pay bribes.",
              "Drug and substance abuse involves misuse of alcohol, bhang, khat and hard drugs, especially among youth. It destroys health, families and futures. Responses include awareness campaigns, counselling centres, school guidance programmes and law enforcement against dealers.",
              "Poverty means many families lack enough food, money, clean water or shelter. It is often caused by unemployment, drought and inequality. Responses include development projects, social support programmes, job creation and teaching people income-generating skills.",
            ],
            keyFacts: [
              {
                title: "Youth unemployment",
                statement:
                  "School leavers without jobs; addressed by skills and entrepreneurship.",
              },
              {
                title: "Corruption",
                statement:
                  "Abuse of public resources; fought by law and honest citizenship.",
              },
              {
                title: "Drug abuse",
                statement:
                  "Misuse of alcohol, bhang and hard drugs; needs counselling and enforcement.",
              },
              {
                title: "Poverty",
                statement:
                  "Lack of basic needs; reduced by jobs, support and development.",
              },
              {
                title: "EACC",
                statement:
                  "Body that investigates and fights corruption in Kenya.",
              },
            ],
            workedExample: {
              problem:
                "A young person finishes school but cannot find a job. What can they do?",
              steps: [
                "Look for skills training or vocational courses.",
                "Start a small business using talents like tailoring, baking or repairs.",
              ],
              answer:
                "Gain skills and start an income-generating activity or business",
            },
            commonMistakes: [
              "Blaming only the government — citizens also have a role in fighting corruption and drugs",
              "Thinking unemployment affects only uneducated people — even graduates struggle",
              "Believing corruption is harmless — it steals resources meant for public services",
            ],
            realLifeLink:
              "Kenya has 'NACADA' (National Authority for the Campaign Against Alcohol and Drug Abuse) running awareness campaigns in schools and communities.",
            diagrams: [challengesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Corruption",
              statement:
                "Dishonest use of public power or resources for private gain.",
            },
            {
              kind: "principle",
              title: "Shared responsibility",
              statement:
                "Government and citizens must work together to fight challenges.",
            },
            {
              kind: "principle",
              title: "Prevention",
              statement:
                "Skills, awareness and strong laws prevent challenges before they grow.",
            },
          ],
          questions: [
            q1(
              "ss6c-ch-01",
              "foundation",
              "Youth unemployment means:",
              mcq(
                [
                  "Young people refusing to work",
                  "Many young people finishing school but unable to find jobs",
                  "Old people retiring early",
                  "Children playing too much",
                ],
                1,
              ),
              "Many young people finishing school but unable to find jobs",
              ["Unemployment is lack of paid work."],
            ),
            q1(
              "ss6c-ch-02",
              "foundation",
              "Corruption is best described as:",
              mcq(
                [
                  "Paying taxes honestly",
                  "Stealing or abusing public resources for private gain",
                  "Helping the poor",
                  "Building schools",
                ],
                1,
              ),
              "Stealing or abusing public resources for private gain",
              ["Corruption is dishonest use of public trust."],
            ),
            q1(
              "ss6c-ch-03",
              "foundation",
              "Drug and substance abuse includes misuse of:",
              mcq(
                [
                  "Water and food only",
                  "Alcohol, bhang and hard drugs",
                  "Books and pens",
                  "Clean air",
                ],
                1,
              ),
              "Alcohol, bhang and hard drugs",
              ["Substance abuse harms health and families."],
            ),
            q1(
              "ss6c-ch-04",
              "foundation",
              "Poverty means a family lacks:",
              mcq(
                [
                  "Enough food, money, water or shelter",
                  "Only entertainment",
                  "School buildings everywhere",
                  "All modern gadgets",
                ],
                0,
              ),
              "Enough food, money, water or shelter",
              ["Poverty is lack of basic needs."],
            ),
            q1(
              "ss6c-ch-05",
              "foundation",
              "The EACC is the body that mainly fights:",
              mcq(["Unemployment", "Corruption", "Floods", "Illiteracy"], 1),
              "Corruption",
              ["EACC = Ethics and Anti-Corruption Commission."],
            ),
            q1(
              "ss6c-ch-06",
              "foundation",
              "Which of these is a response to youth unemployment?",
              mcq(
                [
                  "Skills training and entrepreneurship",
                  "Paying more bribes",
                  "Taking more drugs",
                  "Refusing to vote",
                ],
                0,
              ),
              "Skills training and entrepreneurship",
              ["Skills and self-employment create jobs."],
            ),
            q1(
              "ss6c-ch-07",
              "foundation",
              "Corruption hurts Kenya because it steals money meant for:",
              mcq(
                [
                  "Personal holidays only",
                  "Schools, roads and hospitals",
                  "Foreign banks only",
                  "Private parties",
                ],
                1,
              ),
              "Schools, roads and hospitals",
              ["Public money should fund public services."],
            ),
            q1(
              "ss6c-ch-08",
              "foundation",
              "NACADA is responsible for campaigning against:",
              mcq(
                [
                  "Corruption",
                  "Alcohol and drug abuse",
                  "Traffic jams",
                  "School fees",
                ],
                1,
              ),
              "Alcohol and drug abuse",
              ["NACADA fights substance abuse."],
            ),
            q1(
              "ss6c-ch-09",
              "standard",
              "A major cause of youth unemployment in Kenya is:",
              mcq(
                [
                  "Too many jobs available",
                  "Too few jobs compared with the number of school leavers",
                  "Young people refusing education",
                  "Too much rainfall",
                ],
                1,
              ),
              "Too few jobs compared with the number of school leavers",
              ["Job supply cannot match the number of graduates."],
            ),
            q1(
              "ss6c-ch-10",
              "standard",
              "Why is drug abuse dangerous for families?",
              mcq(
                [
                  "It wastes money and destroys health and relationships",
                  "It improves family wealth",
                  "It helps children study",
                  "It builds stronger houses",
                ],
                0,
              ),
              "It wastes money and destroys health and relationships",
              ["Addiction harms health, income and family bonds."],
            ),
            q1(
              "ss6c-ch-11",
              "standard",
              "Poverty in Kenya is often worsened by:",
              mcq(
                [
                  "Drought, unemployment and inequality",
                  "Too much food",
                  "Too many jobs",
                  "Universal free services",
                ],
                0,
              ),
              "Drought, unemployment and inequality",
              ["These factors reduce incomes and access to needs."],
            ),
            q1(
              "ss6c-ch-12",
              "standard",
              "Citizens can fight corruption by:",
              mcq(
                [
                  "Paying bribes quietly",
                  "Refusing bribes and reporting wrongdoing",
                  "Hiding all evidence",
                  "Electing only friends",
                ],
                1,
              ),
              "Refusing bribes and reporting wrongdoing",
              ["Honest citizens weaken corruption."],
            ),
            q1(
              "ss6c-ch-13",
              "standard",
              "Which is the best way for a school leaver to fight unemployment?",
              mcq(
                [
                  "Wait for the government to give everything",
                  "Learn a skill and start a small business",
                  "Join a gang",
                  "Abuse drugs",
                ],
                1,
              ),
              "Learn a skill and start a small business",
              ["Entrepreneurship creates one's own job."],
            ),
            q1(
              "ss6c-ch-14",
              "advanced",
              "Compare unemployment and underemployment.",
              text([
                "unemployment means no job at all while underemployment means working but not enough hours or using fewer skills",
                "unemployed have no work; underemployed have work but it does not match their skills or hours",
                "unemployment is zero work, underemployment is too little or mismatched work",
              ]),
              "Unemployment is having no job while underemployment is working below one's skills or desired hours",
              ["Must contrast the two terms.", "Clear distinction."],
            ),
            q1(
              "ss6c-ch-15",
              "advanced",
              "Why is corruption called a 'silent thief'?",
              mcq(
                [
                  "It steals quietly over time while people suffer missing services",
                  "It only steals from banks",
                  "It happens at night only",
                  "It is invisible to everyone",
                ],
                0,
              ),
              "It steals quietly over time while people suffer missing services",
              ["Corruption diverts public funds without obvious violence."],
            ),
            q1(
              "ss6c-ch-16",
              "standard",
              "Which group can help a person abusing drugs recover?",
              mcq(
                [
                  "Drug dealers",
                  "Counsellors and rehabilitation centres",
                  "Street gangs",
                  "Nobody",
                ],
                1,
              ),
              "Counsellors and rehabilitation centres",
              ["Treatment and counselling support recovery."],
            ),
            bq({
              key: "ss6c-ch-17",
              difficulty: "advanced",
              prompt:
                "Explain two effects of youth unemployment on Kenyan society.",
              answer: text([
                "it leads to crime and drug abuse because idle youth seek money or escape, and it slows national development by wasting educated talent",
                "frustration causes crime and substance abuse while wasted skills slow economic growth",
                "increased crime/drug use and lost productivity for the economy",
              ]),
              finalAnswer:
                "Unemployment fuels crime and drug abuse and wastes skills needed for development",
              steps: [
                [
                  "Identify the social effect.",
                  "Idle youth may turn to crime or drugs.",
                  "B1",
                ],
                [
                  "Identify the economic effect.",
                  "Wasted skills slow development and growth.",
                  "A1",
                ],
                [
                  "Explain the link.",
                  "No jobs means no income and unused talent.",
                  "A1",
                ],
              ],
              notes: ["Accept any two well-explained effects."],
            }),
            q1(
              "ss6c-ch-18",
              "advanced",
              "Evaluate the statement: 'Corruption can only be stopped by the government.' Do you agree? Give two reasons.",
              text([
                "disagree because citizens who refuse bribes and report crimes also weaken corruption at every level",
                "partly — laws and agencies help but honest citizens are needed to make them work",
                "both government and citizens must act together to end corruption",
              ]),
              "Disagree — citizens also play a key role by refusing bribes and reporting corruption",
              [
                "Must recognise citizens' responsibility.",
                "Judgement with reasons.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "peacebuilding-and-conflict-resolution",
          title: "Peacebuilding and conflict resolution",
          summary:
            "Explain causes of conflict, describe peaceful resolution methods such as mediation and negotiation, and discuss reconciliation.",
          lesson: {
            objectives: [
              "Identify causes of conflict in society",
              "Explain peaceful conflict resolution methods",
              "Describe the role of forgiveness and reconciliation",
            ],
            explanation: [
              "Conflict is a disagreement or struggle between people or groups. Common causes include competition for scarce resources like land and water, misunderstanding, greed, ethnic or political differences, and failure to share fairly. Conflict becomes dangerous when people use violence.",
              "Peaceful resolution starts with identifying the problem and talking openly. Negotiation means both sides discuss and agree on a solution. Mediation uses a neutral third party who listens to both sides and helps them reach agreement — like elders or teachers mediating a school dispute.",
              "Other tools include arbitration (a trusted person decides), compromise (each side gives up something) and apology. After agreement, reconciliation means repairing the relationship so peace lasts. Kenya promotes peace through the National Cohesion and Integration Commission and community peace initiatives.",
              "Peacebuilding goes beyond stopping one fight — it prevents future conflicts through justice, equal sharing of resources, dialogue and forgiveness. A famous example is Kenya's 2008 post-election violence, after which leaders negotiated a coalition government and reconciliation efforts helped heal the nation.",
            ],
            keyFacts: [
              {
                title: "Conflict",
                statement:
                  "A serious disagreement or struggle between parties.",
              },
              {
                title: "Negotiation",
                statement: "Direct talks where sides agree on a solution.",
              },
              {
                title: "Mediation",
                statement: "Neutral third party helps conflicting sides agree.",
              },
              {
                title: "Arbitration",
                statement: "Trusted person decides the dispute for both sides.",
              },
              {
                title: "Reconciliation",
                statement: "Repairing relationships so peace lasts.",
              },
            ],
            workedExample: {
              problem:
                "Two friends quarrel over a borrowed item. How can a teacher resolve it peacefully?",
              steps: [
                "The teacher acts as a mediator — a neutral third party.",
                "She hears both sides, then guides them to a fair agreement like sharing or returning the item.",
              ],
              answer:
                "Through mediation — listening to both sides and guiding a fair agreement",
            },
            commonMistakes: [
              "Thinking conflict always means fighting — disagreement handled peacefully is not violence",
              "Believing only courts can solve disputes — elders, teachers and mediators help too",
              "Confusing mediation (mediator helps sides agree) with arbitration (arbiter decides)",
            ],
            realLifeLink:
              "After Kenya's 2008 election violence, the National Cohesion and Integration Commission was formed and leaders signed a peace agreement to rebuild trust.",
            diagrams: [peaceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Conflict",
              statement:
                "A disagreement or struggle between individuals or groups.",
            },
            {
              kind: "definition",
              title: "Mediation",
              statement:
                "Using a neutral third party to help sides reach agreement.",
            },
            {
              kind: "principle",
              title: "Reconciliation",
              statement:
                "Restoring trust and relationships after conflict so peace is lasting.",
            },
          ],
          questions: [
            q1(
              "ss6c-pe-01",
              "foundation",
              "Conflict is best defined as:",
              mcq(
                [
                  "A peaceful agreement",
                  "A serious disagreement or struggle between parties",
                  "A type of celebration",
                  "A government building",
                ],
                1,
              ),
              "A serious disagreement or struggle between parties",
              ["Conflict means serious disagreement."],
            ),
            q1(
              "ss6c-pe-02",
              "foundation",
              "Competition for scarce resources like land and water can cause:",
              mcq(
                [
                  "Conflicts between communities",
                  "More rainfall",
                  "Universal peace",
                  "Free education",
                ],
                0,
              ),
              "Conflicts between communities",
              ["Scarcity creates competition and tension."],
            ),
            q1(
              "ss6c-pe-03",
              "foundation",
              "Negotiation means:",
              mcq(
                [
                  "Fighting until one side wins",
                  "Direct talks where both sides work towards agreement",
                  "Ignoring the problem",
                  "Paying someone to decide",
                ],
                1,
              ),
              "Direct talks where both sides work towards agreement",
              ["Negotiation is face-to-face discussion."],
            ),
            q1(
              "ss6c-pe-04",
              "foundation",
              "Mediation uses:",
              mcq(
                [
                  "A neutral third party to help sides agree",
                  "Soldiers to force peace",
                  "Bribes to end disputes",
                  "Silence to avoid the issue",
                ],
                0,
              ),
              "A neutral third party to help sides agree",
              ["Mediators guide but do not decide."],
            ),
            q1(
              "ss6c-pe-05",
              "foundation",
              "Reconciliation means:",
              mcq(
                [
                  "Punishing the loser",
                  "Repairing relationships so peace lasts",
                  "Forgetting everything forever",
                  "Starting a new war",
                ],
                1,
              ),
              "Repairing relationships so peace lasts",
              ["Reconciliation heals after conflict."],
            ),
            q1(
              "ss6c-pe-06",
              "foundation",
              "Which of these is NOT a cause of conflict?",
              mcq(
                [
                  "Competition for resources",
                  "Misunderstanding",
                  "Sharing fairly and talking openly",
                  "Political differences",
                ],
                2,
              ),
              "Sharing fairly and talking openly",
              ["Fairness and dialogue prevent conflict."],
            ),
            q1(
              "ss6c-pe-07",
              "foundation",
              "Arbitration differs from mediation because in arbitration:",
              mcq(
                [
                  "The neutral person helps sides agree themselves",
                  "The trusted person decides the outcome",
                  "No one listens to either side",
                  "The stronger side always wins",
                ],
                1,
              ),
              "The trusted person decides the outcome",
              ["Arbitrators decide; mediators only guide."],
            ),
            q1(
              "ss6c-pe-08",
              "foundation",
              "In Kenya, conflicts over land are often resolved with help from:",
              mcq(
                [
                  "Foreign soldiers",
                  "Elders and mediators",
                  "Drug dealers",
                  "Random strangers",
                ],
                1,
              ),
              "Elders and mediators",
              ["Traditional and formal mediators resolve disputes."],
            ),
            q1(
              "ss6c-pe-09",
              "standard",
              "Why is dialogue important in conflict resolution?",
              mcq(
                [
                  "It lets each side understand the other's view and find common ground",
                  "It wastes time only",
                  "It proves who is stronger",
                  "It ends all laws",
                ],
                0,
              ),
              "It lets each side understand the other's view and find common ground",
              ["Talking builds understanding and solutions."],
            ),
            q1(
              "ss6c-pe-10",
              "standard",
              "A compromise in conflict means:",
              mcq(
                [
                  "One side takes everything",
                  "Each side gives up something to reach agreement",
                  "Both sides stop talking",
                  "The dispute is forgotten without agreement",
                ],
                1,
              ),
              "Each side gives up something to reach agreement",
              ["Compromise requires mutual concession."],
            ),
            q1(
              "ss6c-pe-11",
              "standard",
              "The National Cohesion and Integration Commission in Kenya mainly works to:",
              mcq(
                [
                  "Promote ethnic hatred",
                  "Build national unity and prevent conflict",
                  "Run football leagues",
                  "Collect import taxes",
                ],
                1,
              ),
              "Build national unity and prevent conflict",
              ["The commission promotes peace and cohesion."],
            ),
            q1(
              "ss6c-pe-12",
              "standard",
              "After Kenya's 2008 post-election violence, peace was restored partly through:",
              mcq(
                [
                  "More violence",
                  "Negotiations and a coalition government",
                  "Closing all schools",
                  "Banning all elections",
                ],
                1,
              ),
              "Negotiations and a coalition government",
              ["Leaders negotiated and shared power to heal the nation."],
            ),
            q1(
              "ss6c-pe-13",
              "standard",
              "A schoolteacher asked to settle a quarrel between pupils should act as a:",
              mcq(
                [
                  "Judge deciding the winner",
                  "Mediator guiding both sides to agreement",
                  "Witness who ignores them",
                  "Police officer arresting pupils",
                ],
                1,
              ),
              "Mediator guiding both sides to agreement",
              ["Teachers mediate school disputes."],
            ),
            q1(
              "ss6c-pe-14",
              "advanced",
              "Compare negotiation and arbitration.",
              text([
                "in negotiation both sides talk and agree themselves while in arbitration a trusted person decides the outcome",
                "negotiation is direct discussion; arbitration has an outside decider",
                "negotiators reach their own agreement; arbiters impose a decision",
              ]),
              "Negotiation lets sides reach their own agreement through talks while arbitration has a neutral person decide",
              ["Must contrast who makes the decision.", "Clear comparison."],
            ),
            q1(
              "ss6c-pe-15",
              "advanced",
              "Forgiveness is important in reconciliation because it:",
              mcq(
                [
                  "Forgets that wrongs happened legally",
                  "Helps heal relationships and prevents revenge",
                  "Means punishing everyone equally",
                  "Requires forgetting all rules",
                ],
                1,
              ),
              "Helps heal relationships and prevents revenge",
              ["Forgiveness breaks cycles of retaliation."],
            ),
            q1(
              "ss6c-pe-16",
              "standard",
              "Which is an example of peacebuilding, not just conflict resolution?",
              mcq(
                [
                  "Stopping one fight between neighbours",
                  "Creating jobs and fair resource sharing so future conflicts are less likely",
                  "Punishing one offender",
                  "Ignoring a small dispute",
                ],
                1,
              ),
              "Creating jobs and fair resource sharing so future conflicts are less likely",
              [
                "Peacebuilding prevents future conflicts through justice and development.",
              ],
            ),
            bq({
              key: "ss6c-pe-17",
              difficulty: "advanced",
              prompt:
                "Describe three steps involved in resolving a conflict peacefully.",
              answer: text([
                "identify the cause, talk or negotiate openly, and use mediation or compromise to reach agreement then reconcile",
                "understand the problem, discuss honestly and agree a fair solution",
                "identify, negotiate/mediate, reconcile",
              ]),
              finalAnswer:
                "Identify the cause, negotiate or mediate to agreement, then reconcile",
              steps: [
                ["Give step one.", "Identify and understand the cause.", "B1"],
                ["Give step two.", "Talk, negotiate or use a mediator.", "A1"],
                [
                  "Give step three.",
                  "Reach agreement and reconcile to keep peace.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid steps in order."],
            }),
            q1(
              "ss6c-pe-18",
              "advanced",
              "Analyse why Kenya needs both conflict resolution and peacebuilding.",
              text([
                "resolution stops current fights while peacebuilding prevents new ones through justice, development and dialogue",
                "resolution handles present disputes; peacebuilding addresses root causes like poverty and inequality",
                "stopping violence alone is temporary — lasting peace needs prevention too",
              ]),
              "Resolution stops present conflicts while peacebuilding prevents future ones by addressing root causes",
              [
                "Must distinguish reaction from prevention.",
                "Analysis with reasons.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
