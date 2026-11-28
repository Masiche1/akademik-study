import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 11 History and Citizenship, expansion strand B.
 * Strand: Citizenship and Governance. Covers the Constitution of
 * Kenya 2010, devolution and county government, elections and the
 * role of the IEBC, political participation, human rights and
 * national values, and good governance and anti-corruption.
 * Existing strands "history-and-citizenship" (pre-colonial
 * kingdoms, rights and responsibilities), "world-history"
 * (world wars, Cold War), "african-history" (civilisations,
 * colonialism, independence, conflicts) and "contemporary-history"
 * (digital divide, peace and inclusivity) are not repeated here.
 * Key prefix: hist11b-. */

const constitutionFlow = flow(
  "How the Constitution of Kenya 2010 was made",
  [
    [
      "CKRC established",
      "The Constitution of Kenya Review Commission was set up in 2000 to collect views.",
    ],
    [
      "Bomas process",
      "A people's constitution was drafted at Bomas with wide public participation.",
    ],
    [
      "Referendum",
      "Kenya voted on 4 August 2010; about 67% of voters approved the draft.",
    ],
    [
      "Promulgation",
      "President Mwai Kibaki promulgated the new Constitution on 27 December 2010.",
    ],
  ],
  {
    caption:
      "The 2010 Constitution was made through public participation and a referendum.",
  },
);

const constitutionTable = table(
  ["Feature", "What it means"],
  [
    ["Supreme law", "The Constitution overrides all other laws"],
    ["Bill of Rights", "Expanded rights including socio-economic rights"],
    ["Devolution", "Power shared with 47 county governments"],
    ["National values", "Article 10 binds all state organs and public officers"],
    ["Independent commissions", "Bodies like IEBC and EACC check the state"],
  ],
  "Key features of the Constitution of Kenya 2010",
);

const countyTable = table(
  ["Area", "National government", "County government"],
  [
    ["Health", "Policy and standards", "County hospitals and clinics"],
    ["Agriculture", "National policy", "Extension services and markets"],
    ["Roads", "National highways", "County roads"],
    ["Water", "Policy framework", "County water services"],
    ["Markets", "Regulation framework", "County markets and trade"],
  ],
  "Shared responsibilities under devolution",
);

const electionFlow = flow(
  "Stages of a general election in Kenya",
  [
    ["Voter registration", "Eligible citizens aged 18 and above register with the IEBC."],
    ["Nominations", "Candidates are cleared by the IEBC and party agents."],
    ["Campaigning", "Candidates present manifestos to voters."],
    ["Polling", "Voters cast ballots on election day at polling stations."],
    ["Tallying and results", "IEBC tallies, declares results and settles disputes."],
  ],
  {
    caption:
      "General elections in Kenya are managed by the Independent Electoral and Boundaries Commission.",
  },
);

const rightsTable = table(
  ["Category of right", "Examples"],
  [
    ["Civil and political", "Life, dignity, equality, expression, association"],
    ["Economic and social", "Education, health, housing, food"],
    ["Group rights", "Minorities and indigenous communities"],
    ["Environmental", "A clean and healthy environment"],
  ],
  "Categories of rights in the Kenyan Bill of Rights",
);

const governanceTable = table(
  ["Principle of good governance", "Meaning"],
  [
    ["Accountability", "Leaders answer for their actions"],
    ["Transparency", "Decisions and budgets are open to the public"],
    ["Rule of law", "Everyone is equal before the law"],
    ["Participation", "Citizens have a say in decisions"],
    ["Responsiveness", "Government serves the people's needs"],
  ],
  "Principles of good governance",
);

/* ------------------------------------------------------------------ */
/* Strand: Citizenship and Governance                                  */
/* ------------------------------------------------------------------ */

export const history11ExpandB: StrandSeed = {
  slug: "citizenship-and-governance",
  title: "Citizenship and Governance",
  subStrands: [
    {
      slug: "constitution-and-devolution",
      title: "The Constitution and Devolution",
      description:
        "Study the making and features of the Constitution of Kenya 2010 and the system of devolution.",
      concepts: [
        makeConcept({
          slug: "the-constitution-of-kenya-2010",
          title: "The Constitution of Kenya 2010",
          summary:
            "Describe how the Constitution of Kenya 2010 was made, its key features and its significance.",
          lesson: {
            objectives: [
              "Describe the process of making the Constitution of Kenya 2010",
              "Identify the key features of the Constitution",
              "Explain the importance of constitutional supremacy",
            ],
            explanation: [
              "Kenya's independence Constitution of 1963 was amended many times, including to create a one-party state in 1982. By the 1990s Kenyans demanded a new constitution. The Constitution of Kenya Review Commission (CKRC) was established in 2000, followed by a people's constitution process at Bomas of Kenya.",
              "A referendum was held on 4 August 2010 and about 67% of voters approved the draft. President Mwai Kibaki promulgated the new Constitution on 27 December 2010. It replaced the independence constitution and became the supreme law of Kenya.",
              "Key features include: supremacy of the Constitution; an expanded Bill of Rights; devolution of power to 47 county governments; separation of powers among the Executive, Legislature and Judiciary; national values and principles of governance in Article 10; and independent commissions and offices such as the IEBC, the Ethics and Anti-Corruption Commission and the Salaries and Remuneration Commission.",
              "The Constitution is important because it limits government power, guarantees citizens' rights, enables public participation and devolves resources and decisions closer to the people. It reflects the sovereignty of the people, who approved it directly through a referendum.",
            ],
            keyFacts: [
              {
                title: "Referendum",
                statement:
                  "Held on 4 August 2010; about 67% of Kenyans approved the draft.",
              },
              {
                title: "Promulgation",
                statement:
                  "President Mwai Kibaki promulgated it on 27 December 2010.",
              },
              {
                title: "Supremacy",
                statement:
                  "The Constitution is the highest law; inconsistent laws are void.",
              },
              {
                title: "Key features",
                statement:
                  "Bill of Rights, devolution into 47 counties, national values, independent commissions.",
              },
            ],
            workedExample: {
              problem:
                "Name two ways the Constitution of Kenya 2010 changed governance in Kenya.",
              steps: [
                "Devolution created 47 county governments.",
                "Independent commissions and expanded rights strengthened accountability.",
              ],
              answer:
                "Devolution into 47 counties and stronger independent institutions",
            },
            commonMistakes: [
              "Confusing the referendum date (4 August 2010) with the promulgation date (27 December 2010)",
              "Thinking the 2010 Constitution weakened rights — it actually expanded them",
              "Believing the President alone wrote the Constitution — it came from public participation and a referendum",
            ],
            realLifeLink:
              "Every Kenyan — including students — is governed by this Constitution; its full text is published by the Kenya Law Reform Commission and the Attorney General's office.",
            diagrams: [constitutionFlow, constitutionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Constitution",
              statement:
                "The supreme law of the land that governs a country and limits the power of government.",
            },
            {
              kind: "definition",
              title: "Constitutional supremacy",
              statement:
                "The Constitution overrides every other law; any inconsistent law is void.",
            },
            {
              kind: "principle",
              title: "Popular sovereignty",
              statement:
                "The Constitution derives its authority from the people, who approved it by referendum.",
            },
            {
              kind: "property",
              title: "Article 10 values",
              statement:
                "National values and principles bind all state organs and public officers.",
            },
          ],
          questions: [
            q1(
              "hist11b-const-01",
              "foundation",
              "On which date was the Constitution of Kenya 2010 promulgated?",
              mcq(
                [
                  "27 December 2010",
                  "4 August 2010",
                  "12 December 1963",
                  "9 August 2022",
                ],
                0,
              ),
              "27 December 2010",
              ["Promulgation took place on 27 December 2010", "Recall the promulgation date."],
            ),
            q1(
              "hist11b-const-02",
              "foundation",
              "The referendum to adopt the new constitution was held on:",
              mcq(
                [
                  "4 August 2010",
                  "27 December 2010",
                  "10 June 2000",
                  "17 November 2010",
                ],
                0,
              ),
              "4 August 2010",
              ["The referendum was held on 4 August 2010", "Recall the referendum date."],
            ),
            q1(
              "hist11b-const-03",
              "foundation",
              "Study the flow chart. Which event came last in making the Constitution of Kenya 2010?",
              mcq(
                [
                  "CKRC established",
                  "Bomas people's process",
                  "Referendum",
                  "Promulgation on 27 December 2010",
                ],
                3,
              ),
              "Promulgation on 27 December 2010",
              ["The last step was promulgation", "Read the final stage of the flow chart."],
              constitutionFlow,
            ),
            q1(
              "hist11b-const-04",
              "foundation",
              "'Supremacy of the Constitution' means:",
              mcq(
                [
                  "The President is above the law",
                  "It is the highest law; any inconsistent law is void",
                  "Parliament can amend it freely",
                  "Courts may ignore it",
                ],
                1,
              ),
              "It is the highest law; any inconsistent law is void",
              ["Supremacy means no law may contradict the Constitution", "Recall the meaning of supremacy."],
            ),
            q1(
              "hist11b-const-05",
              "foundation",
              "Who promulgated the Constitution of Kenya 2010?",
              mcq(
                ["Uhuru Kenyatta", "Mwai Kibaki", "Daniel arap Moi", "Raila Odinga"],
                1,
              ),
              "Mwai Kibaki",
              ["President Mwai Kibaki promulgated it", "Recall who promulgated the Constitution."],
            ),
            q1(
              "hist11b-const-06",
              "foundation",
              "The Constitution of Kenya Review Commission (CKRC) was established in:",
              mcq(["2000", "1982", "1992", "2010"], 0),
              "2000",
              ["The CKRC was set up in 2000", "Recall the year of the CKRC."],
            ),
            q1(
              "hist11b-const-07",
              "foundation",
              "Name the process through which Kenyans directly approved the 2010 Constitution.",
              text(["referendum", "a referendum", "national referendum", "popular referendum"]),
              "A national referendum held on 4 August 2010",
              ["Kenyans approved the draft through a referendum", "Recall the approval process."],
            ),
            bq({
              key: "hist11b-const-08",
              difficulty: "standard",
              prompt: "State two features introduced by the Constitution of Kenya 2010.",
              answer: text([
                "devolution into 47 counties; an expanded Bill of Rights; national values and principles; independent commissions",
                "devolution, expanded Bill of Rights, national values, independent commissions",
              ]),
              finalAnswer: "Devolution into 47 counties and an expanded Bill of Rights",
              steps: [
                ["Devolution into 47 county governments is one feature", "Identify one feature.", "M1"],
                ["An expanded Bill of Rights is another feature", "Identify a second feature.", "A1"],
              ],
              notes: ["Accept any two correct features."],
            }),
            q1(
              "hist11b-const-09",
              "standard",
              "The Bill of Rights is contained in which chapter of the Constitution?",
              mcq(
                ["Chapter One", "Chapter Two", "Chapter Four", "Chapter Ten"],
                2,
              ),
              "Chapter Four",
              ["The Bill of Rights is Chapter Four", "Recall the chapter number."],
            ),
            q1(
              "hist11b-const-10",
              "standard",
              "Devolution under the 2010 Constitution created how many counties?",
              mcq(["34", "42", "47", "50"], 2),
              "47",
              ["Kenya has 47 counties", "Recall the number of counties."],
            ),
            q1(
              "hist11b-const-11",
              "standard",
              "Which of the following is NOT a national value under Article 10?",
              mcq(
                ["Patriotism", "National unity", "Rule of law", "Tribalism"],
                3,
              ),
              "Tribalism",
              ["Tribalism is not a national value", "Identify the value not listed in Article 10."],
            ),
            q1(
              "hist11b-const-12",
              "standard",
              "Explain what is meant by 'constitutional supremacy'.",
              text([
                "the constitution is the highest law of the land and any law inconsistent with it is void",
                "the constitution overrides all other laws in Kenya",
              ]),
              "The Constitution is the highest law; any inconsistent law is void",
              ["Supremacy means the Constitution overrides all other laws", "Explain constitutional supremacy."],
            ),
            bq({
              key: "hist11b-const-13",
              difficulty: "standard",
              prompt: "Explain two reasons why Kenyans needed a new constitution in 2010.",
              answer: text([
                "the independence constitution had been amended many times and concentrated power; people demanded a people-driven constitution with devolution, rights and accountability",
                "excessive amendments, concentration of power, demand for devolution and accountability",
              ]),
              finalAnswer:
                "The old constitution concentrated power and had been amended many times; Kenyans wanted a people-driven constitution",
              steps: [
                ["The independence constitution was amended many times and concentrated power", "Give one reason.", "M1"],
                ["Citizens demanded a people-driven constitution with rights and devolution", "Give a second reason.", "A1"],
              ],
            }),
            q1(
              "hist11b-const-14",
              "advanced",
              "Which statement best describes a key difference between the 1963 and 2010 constitutions?",
              mcq(
                [
                  "The 2010 constitution reduced citizens' rights",
                  "The 2010 constitution expanded the Bill of Rights, devolved power and created independent commissions",
                  "The 2010 constitution made Kenya a one-party state",
                  "The 2010 constitution abolished elections",
                ],
                1,
              ),
              "The 2010 constitution expanded the Bill of Rights, devolved power and created independent commissions",
              ["The 2010 Constitution expanded rights and devolved power", "Compare the two constitutions."],
            ),
            q1(
              "hist11b-const-15",
              "foundation",
              "Which independent commission is responsible for conducting elections in Kenya?",
              mcq(
                ["EACC", "IEBC", "CAK", "Public Service Commission"],
                1,
              ),
              "IEBC",
              ["The IEBC conducts elections", "Identify the electoral commission."],
            ),
            q1(
              "hist11b-const-16",
              "advanced",
              "Explain how Article 10 national values influence the conduct of government.",
              text([
                "article 10 values bind all state organs and public officers; they guide laws, policies and decisions towards patriotism, rule of law, transparency and accountability",
                "national values are binding principles that guide all government conduct",
              ]),
              "Article 10 values bind all state organs and guide laws, policies and decisions",
              ["National values bind state organs and guide conduct", "Explain Article 10."],
            ),
            bq({
              key: "hist11b-const-17",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that the Constitution of Kenya 2010 strengthened accountability in Kenya.",
              answer: text([
                "yes — it created independent commissions like IEBC and EACC, guaranteed public participation and devolved power to counties; however, implementation still faces challenges of capacity and corruption",
                "independent commissions, public participation and devolution improved accountability though implementation is imperfect",
              ]),
              finalAnswer:
                "The Constitution improved accountability through independent commissions, participation and devolution, though implementation challenges remain",
              steps: [
                ["Independent commissions like IEBC and EACC check the state", "State one accountability mechanism.", "M1"],
                ["Devolution and public participation brought government closer to citizens", "State a second mechanism.", "M1"],
                ["Implementation still faces capacity and corruption challenges", "Evaluate with a limitation.", "A1"],
              ],
              notes: ["Award marks for mechanisms and a balanced judgement."],
            }),
            q1(
              "hist11b-const-18",
              "foundation",
              "Kenya's first constitution at independence was adopted in:",
              mcq(["1963", "1964", "1978", "1992"], 0),
              "1963",
              ["The independence constitution dates from 1963", "Recall the year of independence."],
            ),
            q1(
              "hist11b-const-19",
              "standard",
              "Which of the following is allowed under the 2010 Constitution but was not allowed under the independence constitution?",
              mcq(
                [
                  "Freedom of expression",
                  "Dual citizenship",
                  "Right to own property",
                  "Right to vote at 18",
                ],
                1,
              ),
              "Dual citizenship",
              ["The 2010 Constitution permits dual citizenship", "Identify the new provision."],
            ),
            q1(
              "hist11b-const-20",
              "standard",
              "The Salaries and Remuneration Commission was created to:",
              mcq(
                [
                  "Set MPs' salaries without Parliament's involvement",
                  "Ensure public officers' remuneration is fair and transparent",
                  "Collect taxes on salaries",
                  "Register voters for elections",
                ],
                1,
              ),
              "Ensure public officers' remuneration is fair and transparent",
              ["The SRC ensures fair and transparent pay", "Recall the commission's role."],
            ),
            q1(
              "hist11b-const-21",
              "foundation",
              "Public participation in making the 2010 Constitution involved:",
              mcq(
                [
                  "Only MPs debating in Parliament",
                  "Citizens giving views through memoranda, forums and the referendum",
                  "Foreign donors writing the text",
                  "The President alone deciding",
                ],
                1,
              ),
              "Citizens giving views through memoranda, forums and the referendum",
              ["Citizens participated through forums and the referendum", "Recall the participation methods."],
            ),
            bq({
              key: "hist11b-const-22",
              difficulty: "standard",
              prompt: "Give two ways the Constitution of Kenya 2010 promotes public participation.",
              answer: text([
                "it requires public participation in decision-making; it provides for referendums, petitions and involvement of citizens in legislative and policy processes",
                "public participation in decisions; referendums and petitions",
              ]),
              finalAnswer:
                "The Constitution requires public participation in decisions and provides for referendums and petitions",
              steps: [
                ["It requires public participation in law-making and policy", "State one way.", "M1"],
                ["It provides for referendums and citizen petitions", "State another way.", "A1"],
              ],
            }),
            q1(
              "hist11b-const-23",
              "foundation",
              "A law passed by Parliament conflicts with the Constitution. What happens?",
              mcq(
                [
                  "It overrides the Constitution",
                  "It is void to the extent of the inconsistency",
                  "The President ignores the Constitution",
                  "It applies only in Nairobi",
                ],
                1,
              ),
              "It is void to the extent of the inconsistency",
              ["Supremacy makes the conflicting law void", "Apply the supremacy principle."],
            ),
            q1(
              "hist11b-const-24",
              "advanced",
              "Explain why the referendum result gave the 2010 Constitution legitimacy.",
              text([
                "because the people directly approved it, showing popular sovereignty, consent and ownership of the supreme law",
                "direct popular approval demonstrated sovereignty and legitimacy",
              ]),
              "Direct popular approval showed sovereignty and gave the Constitution legitimacy",
              ["The people's vote made the Constitution legitimate", "Explain legitimacy through the referendum."],
            ),
          ],
        }),
        makeConcept({
          slug: "devolution-and-county-government",
          title: "Devolution and county government",
          summary:
            "Explain what devolution is, how county governments work and the benefits and challenges of devolution in Kenya.",
          lesson: {
            objectives: [
              "Define devolution and distinguish it from decentralisation",
              "Describe the structure and functions of county government",
              "Discuss the benefits and challenges of devolution",
            ],
            explanation: [
              "Devolution is the constitutional transfer of power, functions and resources from the national government to county governments. Kenya has 47 counties, each governed by an elected governor, deputy governor, county assembly members (MCAs) and county executive committee.",
              "Devolution differs from decentralisation: devolution is guaranteed by the Constitution and cannot be withdrawn by the central government, while decentralisation involves delegated powers that the centre can take back. Under devolution, both national and county governments share responsibilities in areas like health, agriculture, roads and water.",
              "Benefits of devolution include bringing services closer to citizens, creating jobs, promoting local development and giving people a voice in local decisions. Counties receive funds through the equitable share, own-source revenue and conditional grants.",
              "Challenges include weak county capacity, corruption, elite capture, inadequate resources, duplication of functions and dependence on national transfers. Effective devolution requires accountability, citizen participation and skilled county staff.",
            ],
            keyFacts: [
              {
                title: "47 counties",
                statement:
                  "Each county has a governor, deputy governor, MCAs and an executive committee.",
              },
              {
                title: "Devolution vs decentralisation",
                statement:
                  "Devolution is constitutionally guaranteed; decentralisation is delegated.",
              },
              {
                title: "County revenue",
                statement:
                  "Equitable share from national revenue, own-source revenue and transfers.",
              },
              {
                title: "Benefits",
                statement:
                  "Services closer to citizens, local development, jobs, participation.",
              },
            ],
            workedExample: {
              problem:
                "Classify each function as national or county: (a) national highways, (b) county health services.",
              steps: [
                "Highways are a national function.",
                "County health services are a county function.",
              ],
              answer: "(a) National; (b) County",
            },
            commonMistakes: [
              "Confusing devolution with decentralisation — devolution is constitutional, decentralisation is delegated",
              "Thinking counties have no revenue-raising powers — they can raise own-source revenue",
              "Assuming devolution eliminates the national government — both levels coexist",
            ],
            realLifeLink:
              "County governments run markets, clinics and county roads; citizens elect governors every five years.",
            diagrams: [countyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Devolution",
              statement:
                "Constitutional transfer of power and resources to county governments.",
            },
            {
              kind: "definition",
              title: "Decentralisation",
              statement:
                "Delegation of powers by the central government that can be withdrawn.",
            },
            {
              kind: "property",
              title: "County government",
              statement:
                "Led by an elected governor with a county assembly and executive committee.",
            },
            {
              kind: "principle",
              title: "Shared functions",
              statement:
                "National and county governments share responsibilities in health, roads, water and agriculture.",
            },
          ],
          questions: [
            q1(
              "hist11b-dev-01",
              "foundation",
              "Devolution is best defined as:",
              mcq(
                [
                  "The President appointing governors",
                  "Constitutional transfer of power and resources to county governments",
                  "Moving the capital to the counties",
                  "Abolishing the national government",
                ],
                1,
              ),
              "Constitutional transfer of power and resources to county governments",
              ["Devolution transfers power constitutionally to counties", "Recall the definition."],
            ),
            q1(
              "hist11b-dev-02",
              "foundation",
              "How many counties does Kenya have under the 2010 Constitution?",
              mcq(["34", "42", "47", "53"], 2),
              "47",
              ["Kenya has 47 counties", "Recall the number."],
            ),
            q1(
              "hist11b-dev-03",
              "foundation",
              "Who is the head of a county government elected by voters?",
              mcq(
                ["County Member of Parliament", "County Governor", "Senator", "Member of County Assembly"],
                1,
              ),
              "County Governor",
              ["The county governor leads the county government", "Identify the county head."],
            ),
            q1(
              "hist11b-dev-04",
              "foundation",
              "MCAs in a county are members of the:",
              mcq(
                ["National Assembly", "County Assembly", "Senate", "County Executive Committee"],
                1,
              ),
              "County Assembly",
              ["MCAs sit in the County Assembly", "Recall the body."],
            ),
            q1(
              "hist11b-dev-05",
              "foundation",
              "Which is a county function?",
              mcq(
                ["Foreign policy", "County health services", "Defence", "National currency"],
                1,
              ),
              "County health services",
              ["County health services are devolved", "Identify the county function."],
            ),
            q1(
              "hist11b-dev-06",
              "foundation",
              "The main difference between devolution and decentralisation is that devolution:",
              mcq(
                [
                  "Can be withdrawn by the central government",
                  "Is guaranteed by the Constitution",
                  "Applies only to cities",
                  "Has no legal basis",
                ],
                1,
              ),
              "Is guaranteed by the Constitution",
              ["Devolution is constitutional; decentralisation is delegated", "Compare the two."],
            ),
            q1(
              "hist11b-dev-07",
              "foundation",
              "County governments mainly receive revenue from:",
              mcq(
                [
                  "Foreign aid only",
                  "The equitable share, own-source revenue and transfers",
                  "County taxes on imports",
                  "Donations from MPs",
                ],
                1,
              ),
              "The equitable share, own-source revenue and transfers",
              ["Counties are funded by the equitable share and own sources", "Recall county revenue."],
            ),
            bq({
              key: "hist11b-dev-08",
              difficulty: "standard",
              prompt: "State two benefits of devolution for citizens.",
              answer: text([
                "services closer to citizens; local development and job creation; citizens have a voice in local decisions",
                "closer services, local development, participation",
              ]),
              finalAnswer:
                "Services closer to citizens and a voice in local development decisions",
              steps: [
                ["Services like clinics and markets are closer to citizens", "State one benefit.", "M1"],
                ["Citizens participate in local decisions and development", "State a second benefit.", "A1"],
              ],
            }),
            bq({
              key: "hist11b-dev-09",
              difficulty: "standard",
              prompt: "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Area", "National government", "County government"],
                [
                  ["Health", "Policy and standards", "County hospitals and clinics"],
                  ["Roads", "National highways", "?"],
                ],
              ),
              answer: mcq(
                ["National parks", "County roads", "Border control", "Currency printing"],
                1,
              ),
              finalAnswer: "County roads",
              steps: [["County roads are a county function", "Read the table.", "B1"]],
            }),
            q1(
              "hist11b-dev-10",
              "standard",
              "The County Assembly in Kenya is responsible for:",
              mcq(
                [
                  "Conducting national elections only",
                  "Making county laws and overseeing the governor",
                  "Commanding the army",
                  "Printing money",
                ],
                1,
              ),
              "Making county laws and overseeing the governor",
              ["The County Assembly makes county laws", "Recall the assembly's role."],
            ),
            q1(
              "hist11b-dev-11",
              "standard",
              "Which body distributes the equitable share of revenue to counties?",
              mcq(
                ["IEBC", "Commission on Revenue Allocation", "EACC", "CAK"],
                1,
              ),
              "Commission on Revenue Allocation",
              ["The CRA recommends revenue sharing", "Identify the body."],
            ),
            q1(
              "hist11b-dev-12",
              "standard",
              "Explain what is meant by 'own-source revenue' for a county.",
              text([
                "revenue a county raises itself, such as from county markets, fees and local taxes",
                "money the county generates from its own sources like markets and fees",
              ]),
              "Revenue raised by the county itself, e.g. markets and fees",
              ["Own-source revenue is raised by the county itself", "Explain the term."],
            ),
            bq({
              key: "hist11b-dev-13",
              difficulty: "standard",
              prompt: "Give two challenges facing county governments in Kenya.",
              answer: text([
                "weak capacity and skills; corruption and elite capture; inadequate resources and dependence on national transfers",
                "capacity gaps, corruption, inadequate funds",
              ]),
              finalAnswer:
                "Weak capacity and corruption are major challenges to county governments",
              steps: [
                ["Counties lack skilled staff and institutional capacity", "State one challenge.", "M1"],
                ["Corruption and dependence on national transfers weaken counties", "State a second challenge.", "A1"],
              ],
            }),
            q1(
              "hist11b-dev-14",
              "advanced",
              "A critic says devolution has only created 'mini-parliaments' and duplication. How would you respond?",
              text([
                "devolution brings services closer to citizens and allows local solutions, but challenges like duplication and capacity gaps must be managed through clear laws and accountability",
                "devolution improves local service delivery though duplication and capacity issues need management",
              ]),
              "Devolution brings services closer to citizens, though duplication and capacity gaps need management",
              ["Acknowledge benefits and challenges of devolution", "Evaluate the criticism."],
            ),
            q1(
              "hist11b-dev-15",
              "advanced",
              "Explain how devolution promotes accountability in Kenya.",
              text([
                "counties are closer to citizens so leaders are more answerable; county assemblies oversee governors; citizens can demand services and budgets at the local level",
                "proximity to citizens and county assemblies make leaders more accountable",
              ]),
              "Proximity to citizens and oversight by county assemblies improve accountability",
              ["Devolution improves local accountability", "Explain the accountability link."],
            ),
            q1(
              "hist11b-dev-16",
              "foundation",
              "Which statement correctly describes county governments under the 2010 Constitution?",
              mcq(
                [
                  "They have no constitutional status",
                  "They are constitutionally established with devolved functions and elected leaders",
                  "They are appointed by the President",
                  "They can make national laws",
                ],
                1,
              ),
              "They are constitutionally established with devolved functions and elected leaders",
              ["Counties are constitutional with elected leaders", "Identify the correct description."],
            ),
            q1(
              "hist11b-dev-17",
              "standard",
              "The County Executive Committee is chaired by:",
              mcq(["The MCA leader", "The Governor", "The Senator", "The Speaker"], 1),
              "The Governor",
              ["The governor chairs the county executive", "Recall the structure."],
            ),
            bq({
              key: "hist11b-dev-18",
              difficulty: "advanced",
              prompt:
                "Discuss two ways devolution has affected service delivery in Kenya.",
              answer: text([
                "positively — health, agriculture and markets reach citizens faster at county level; negatively — uneven capacity and corruption mean some counties deliver poorer services",
                "faster local services but uneven quality due to capacity and corruption",
              ]),
              finalAnswer:
                "Devolution brought services closer but delivery quality varies with county capacity",
              steps: [
                ["Services like clinics and markets are now managed at county level", "State the positive effect.", "M1"],
                ["Uneven capacity and corruption cause disparities between counties", "State the negative effect.", "A1"],
              ],
            }),
            q1(
              "hist11b-dev-19",
              "standard",
              "Citizens engage with county government mainly through:",
              mcq(
                [
                  "Only national elections",
                  "County budgets, public participation forums and barazas",
                  "Foreign embassies",
                  "The Supreme Court",
                ],
                1,
              ),
              "County budgets, public participation forums and barazas",
              ["Citizens engage via budgets and forums", "Identify participation channels."],
            ),
            q1(
              "hist11b-dev-20",
              "foundation",
              "Why did Kenya's 2010 Constitution introduce devolution?",
              text([
                "to bring government and resources closer to the people, reduce regional inequality and give citizens a voice in development decisions",
                "to decentralise power, reduce inequality and increase citizen participation",
              ]),
              "To bring power and resources closer to the people and reduce inequality",
              ["Devolution was introduced for proximity, equity and participation", "Explain the rationale."],
            ),
            q1(
              "hist11b-dev-21",
              "foundation",
              "A county assembly member is also known as an:",
              mcq(["MP", "MCA", "MP for the county", "Senator"], 1),
              "MCA",
              ["MCA stands for Member of County Assembly", "Recall the abbreviation."],
            ),
            bq({
              key: "hist11b-dev-22",
              difficulty: "standard",
              prompt: "State two functions of a county government.",
              answer: text([
                "county health services and county roads; also agriculture extension, markets, water and early childhood education",
                "health services, county roads, markets, agriculture",
              ]),
              finalAnswer: "County health services and county roads",
              steps: [
                ["County health services are a county function", "State one function.", "B1"],
                ["County roads are another county function", "State a second function.", "B1"],
              ],
            }),
            q1(
              "hist11b-dev-23",
              "advanced",
              "Explain one way devolution can strengthen democracy in Kenya.",
              text([
                "by creating more elected leaders closer to citizens and giving people more opportunities to participate in decisions affecting their lives",
                "more elected leaders and closer participation strengthen democracy",
              ]),
              "More elected leaders and greater citizen participation strengthen democracy",
              ["Devolution increases participation and accountability", "Explain the democratic benefit."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "elections-and-political-participation",
      title: "Elections and Political Participation",
      description:
        "Study elections in Kenya, the role of the IEBC, political parties and citizen participation.",
      concepts: [
        makeConcept({
          slug: "elections-and-the-role-of-iebc",
          title: "Elections and the role of the IEBC",
          summary:
            "Describe how elections are conducted in Kenya and the functions of the Independent Electoral and Boundaries Commission.",
          lesson: {
            objectives: [
              "Explain how general elections are conducted in Kenya",
              "Describe the functions of the IEBC",
              "Analyse key electoral outcomes including the 2007, 2017 and 2022 elections",
            ],
            explanation: [
              "General elections in Kenya are held every five years on the second Tuesday of August. Voters aged 18 and above must be registered with the IEBC and present a national ID at polling stations. Candidates are nominated and cleared by the IEBC before campaigning.",
              "The Independent Electoral and Boundaries Commission (IEBC) is established under Article 88 of the Constitution. Its functions include registering voters, conducting elections, delimiting electoral boundaries, resolving electoral disputes, conducting voter education and registering political parties.",
              "Presidential candidates must win more than half of all valid votes cast AND at least 25% of the votes in each of at least 24 counties. If no candidate meets this threshold, a run-off is held between the top two candidates within 30 days. The 2010 Constitution also allows independent candidates to contest elected positions.",
              "Major elections shaped Kenya's democracy: the disputed 2007 election led to violence and a power-sharing government; the 2017 election was annulled by the Supreme Court and repeated; the 2022 election saw William Ruto elected president under the UDA party. These events show the importance of credible, independent electoral management.",
            ],
            keyFacts: [
              {
                title: "General elections",
                statement:
                  "Held every five years on the second Tuesday of August.",
              },
              {
                title: "IEBC",
                statement:
                  "Article 88 body that registers voters, conducts elections and delimits boundaries.",
              },
              {
                title: "Presidential threshold",
                statement:
                  "More than half of valid votes plus 25% in at least 24 counties.",
              },
              {
                title: "Independent candidates",
                statement:
                  "Allowed to contest elected positions under the 2010 Constitution.",
              },
            ],
            workedExample: {
              problem:
                "A presidential candidate wins 51% of valid votes but only 20% in most counties. Is he declared winner?",
              steps: [
                "He needs more than half of valid votes AND 25% in at least 24 counties.",
                "He fails the county threshold, so a run-off is required.",
              ],
              answer:
                "No — he must also secure at least 25% in 24 counties; otherwise a run-off is held",
            },
            commonMistakes: [
              "Thinking the president needs only a simple majority — the county threshold also applies",
              "Believing the IEBC appoints itself — commissioners are appointed by the President with Parliament's approval",
              "Forgetting that the Supreme Court can annul a presidential election",
            ],
            realLifeLink:
              "Kenyan voters aged 18 and above voted in the August 2022 general election; results were declared by the IEBC and challenged at the Supreme Court.",
            diagrams: [electionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "IEBC",
              statement:
                "Independent body under Article 88 that manages voter registration and elections.",
            },
            {
              kind: "principle",
              title: "Presidential threshold",
              statement:
                "Winner needs over 50% of valid votes and 25% in at least 24 counties.",
            },
            {
              kind: "property",
              title: "Election cycle",
              statement:
                "General elections every five years on the second Tuesday of August.",
            },
            {
              kind: "principle",
              title: "Judicial oversight",
              statement:
                "The Supreme Court may annul a presidential election and order a repeat.",
            },
          ],
          questions: [
            q1(
              "hist11b-elec-01",
              "foundation",
              "General elections in Kenya are held every:",
              mcq(["Three years", "Four years", "Five years", "Seven years"], 2),
              "Five years",
              ["General elections are held every five years", "Recall the election cycle."],
            ),
            q1(
              "hist11b-elec-02",
              "foundation",
              "Under the Constitution, general elections are held on:",
              mcq(
                [
                  "The first Monday of December",
                  "The second Tuesday of August",
                  "The last Friday of June",
                  "A date chosen by the President",
                ],
                1,
              ),
              "The second Tuesday of August",
              ["Elections are on the second Tuesday of August", "Recall the constitutional date."],
            ),
            q1(
              "hist11b-elec-03",
              "foundation",
              "The body responsible for conducting elections in Kenya is the:",
              mcq(
                [
                  "Supreme Court",
                  "IEBC",
                  "EACC",
                  "National Assembly",
                ],
                1,
              ),
              "IEBC",
              ["The IEBC conducts elections", "Identify the commission."],
            ),
            q1(
              "hist11b-elec-04",
              "foundation",
              "At what age can a Kenyan citizen vote in an election?",
              mcq(["16", "18", "21", "25"], 1),
              "18",
              ["The voting age is 18", "Recall the voting age."],
            ),
            q1(
              "hist11b-elec-05",
              "foundation",
              "What must a voter present at a polling station on election day?",
              mcq(
                ["A passport", "A national ID or voter card", "A birth certificate", "A driving licence"],
                1,
              ),
              "A national ID or voter card",
              ["Voters identify themselves with ID", "Recall the identification requirement."],
            ),
            q1(
              "hist11b-elec-06",
              "foundation",
              "The IEBC is established under which article of the Constitution?",
              mcq(["Article 10", "Article 88", "Article 95", "Article 163"], 1),
              "Article 88",
              ["The IEBC is created by Article 88", "Recall the constitutional article."],
            ),
            bq({
              key: "hist11b-elec-07",
              difficulty: "foundation",
              prompt: "Study the flow chart. What happens after voters cast their ballots?",
              diagram: electionFlow,
              answer: mcq(
                ["Nominations", "Tallying and declaration of results", "Voter registration", "Campaigning"],
                1,
              ),
              finalAnswer: "Tallying and declaration of results",
              steps: [["Results are tallied after polling", "Read the final stage of the flow.", "B1"]],
            }),
            bq({
              key: "hist11b-elec-08",
              difficulty: "standard",
              prompt: "State two functions of the IEBC.",
              answer: text([
                "registering voters and conducting elections; also delimiting boundaries, voter education and resolving electoral disputes",
                "voter registration, conducting elections, boundary delimitation",
              ]),
              finalAnswer:
                "Registering voters and conducting elections are core IEBC functions",
              steps: [
                ["Registering voters and conducting elections", "State one function.", "M1"],
                ["Delimiting boundaries or conducting voter education", "State a second function.", "A1"],
              ],
            }),
            q1(
              "hist11b-elec-09",
              "standard",
              "To win a presidential election outright, a candidate must get:",
              mcq(
                [
                  "A simple majority of votes",
                  "More than half of valid votes plus 25% in at least 24 counties",
                  "All votes in Nairobi",
                  "25% of votes in every county",
                ],
                1,
              ),
              "More than half of valid votes plus 25% in at least 24 counties",
              ["The threshold is over 50% plus 25% in 24 counties", "Recall the threshold."],
            ),
            q1(
              "hist11b-elec-10",
              "standard",
              "If no presidential candidate meets the threshold, what happens?",
              mcq(
                [
                  "The IEBC picks the winner",
                  "A run-off is held between the top two candidates",
                  "Elections are postponed for ten years",
                  "The President appoints a winner",
                ],
                1,
              ),
              "A run-off is held between the top two candidates",
              ["A run-off decides the presidency", "Recall the run-off rule."],
            ),
            q1(
              "hist11b-elec-11",
              "standard",
              "Under the 2010 Constitution, which of the following can contest elected positions?",
              mcq(
                ["Only party members", "Independent candidates", "Only MPs", "Only civil servants"],
                1,
              ),
              "Independent candidates",
              ["Independent candidates are allowed", "Recall the provision."],
            ),
            q1(
              "hist11b-elec-12",
              "standard",
              "The Supreme Court's role in presidential elections is to:",
              mcq(
                [
                  "Count the votes",
                  "Hear petitions and annul elections if the law was violated",
                  "Register candidates",
                  "Fund campaigns",
                ],
                1,
              ),
              "Hear petitions and annul elections if the law was violated",
              ["The Supreme Court hears election petitions", "Recall the court's role."],
            ),
            q1(
              "hist11b-elec-13",
              "standard",
              "The 2007 disputed election in Kenya led to:",
              mcq(
                [
                  "Immediate independence",
                  "Post-election violence and a power-sharing government",
                  "Kenya leaving the Commonwealth",
                  "A new currency",
                ],
                1,
              ),
              "Post-election violence and a power-sharing government",
              ["2007 led to violence and a coalition government", "Recall the outcome."],
            ),
            bq({
              key: "hist11b-elec-14",
              difficulty: "standard",
              prompt:
                "Explain what happened to the 2017 presidential election result.",
              answer: text([
                "the Supreme Court annulled the result citing irregularities and ordered a repeat election, which President Uhuru Kenyatta won",
                "supreme court annulled the result; a repeat election was held",
              ]),
              finalAnswer:
                "The Supreme Court annulled the 2017 result and ordered a repeat election",
              steps: [
                ["The Supreme Court annulled the presidential result for irregularities", "State the court action.", "M1"],
                ["A repeat election was held within 60 days and Uhuru Kenyatta was declared winner", "State the consequence.", "A1"],
              ],
            }),
            q1(
              "hist11b-elec-15",
              "foundation",
              "The 2022 general election was won by:",
              mcq(
                ["Raila Odinga", "William Ruto", "Uhuru Kenyatta", "Musalia Mudavadi"],
                1,
              ),
              "William Ruto",
              ["William Ruto won the 2022 election under UDA", "Recall the winner."],
            ),
            q1(
              "hist11b-elec-16",
              "foundation",
              "Which statement about the IEBC is correct?",
              mcq(
                [
                  "Its members are elected by voters",
                  "Its chairperson is appointed by the President with Parliament's approval",
                  "It reports to political parties",
                  "It has existed since 1963",
                ],
                1,
              ),
              "Its chairperson is appointed by the President with Parliament's approval",
              ["IEBC leadership is appointed with parliamentary approval", "Recall the appointment process."],
            ),
            q1(
              "hist11b-elec-17",
              "advanced",
              "Explain why voter registration is important for credible elections.",
              text([
                "registration ensures only eligible citizens vote; it prevents multiple voting and disenfranchisement and gives the IEBC an accurate voter register",
                "it ensures eligible citizens vote and prevents fraud",
              ]),
              "Registration ensures only eligible citizens vote and prevents fraud",
              ["Registration secures a credible voter roll", "Explain its importance."],
            ),
            bq({
              key: "hist11b-elec-18",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the Supreme Court's annulment of the 2017 presidential election.",
              answer: text([
                "it showed the judiciary could check the executive and IEBC; it strengthened the rule of law and electoral credibility although the repeat election was still disputed",
                "it demonstrated judicial independence and the rule of law in elections",
              ]),
              finalAnswer:
                "The annulment showed judicial independence and strengthened electoral credibility",
              steps: [
                ["It proved the courts could check executive and electoral power", "State the significance.", "M1"],
                ["It strengthened the rule of law although the repeat election remained contested", "State the limitation.", "A1"],
              ],
            }),
            q1(
              "hist11b-elec-19",
              "standard",
              "Political parties in Kenya must be registered by the:",
              mcq(
                ["IEBC", "Registrar of Political Parties", "Supreme Court", "EACC"],
                1,
              ),
              "Registrar of Political Parties",
              ["Parties register with the Registrar of Political Parties", "Recall the registrar."],
            ),
            q1(
              "hist11b-elec-20",
              "foundation",
              "On election day, voting takes place at:",
              mcq(
                ["IEBC headquarters", "Polling stations", "County offices", "Local hotels"],
                1,
              ),
              "Polling stations",
              ["Voting happens at polling stations", "Recall where votes are cast."],
            ),
            q1(
              "hist11b-elec-21",
              "standard",
              "The county threshold for a presidential winner exists to:",
              mcq(
                [
                  "Give counties more voters",
                  "Ensure the winner has national support across regions",
                  "Speed up counting",
                  "Reduce election costs",
                ],
                1,
              ),
              "Ensure the winner has national support across regions",
              ["The threshold promotes national support", "Explain the purpose."],
            ),
            bq({
              key: "hist11b-elec-22",
              difficulty: "standard",
              prompt: "Name two requirements for a Kenyan citizen to vote.",
              answer: text([
                "be a citizen aged 18 and above; be registered as a voter with the IEBC and present identification on election day",
                "citizenship, age 18 and above, voter registration",
              ]),
              finalAnswer:
                "Citizenship, being 18 or older, and IEBC voter registration",
              steps: [
                ["Must be a Kenyan citizen aged 18 and above", "State one requirement.", "B1"],
                ["Must be registered with the IEBC and identified on election day", "State a second requirement.", "B1"],
              ],
            }),
            q1(
              "hist11b-elec-23",
              "advanced",
              "Evaluate whether Kenya's elections have become more credible since 2007.",
              text([
                "yes — the 2010 Constitution created the independent IEBC, allowed independent candidates, the Supreme Court annulled the 2017 result and technology improved tallying; however disputes and allegations of irregularities persist",
                "more credible due to independent IEBC, judicial oversight and technology, though disputes remain",
              ]),
              "Elections are more credible due to independent management and judicial oversight, though disputes persist",
              ["Weigh improvements against remaining disputes", "Evaluate election credibility."],
            ),
            q1(
              "hist11b-elec-24",
              "advanced",
              "Explain the role of political parties in Kenyan elections.",
              text([
                "parties nominate candidates, present manifestos, campaign and form governments; registered parties contest elections and hold parties to account through party primaries",
                "parties nominate candidates, campaign and form governments",
              ]),
              "Parties nominate candidates, campaign and form governments",
              ["Parties organise candidates and campaign", "Explain the party role."],
            ),
          ],
        }),
        makeConcept({
          slug: "political-participation-and-civic-engagement",
          title: "Political participation and civic engagement",
          summary:
            "Explain how citizens participate in politics beyond voting, the history of multiparty politics and civic engagement in Kenya.",
          lesson: {
            objectives: [
              "Describe ways citizens participate in politics",
              "Explain the history of multiparty politics in Kenya",
              "Discuss the role of civic education and civil society",
            ],
            explanation: [
              "Political participation is not only voting. Citizens participate by joining political parties, attending barazas and public forums, contacting their representatives, signing petitions, engaging on social media, volunteering for community projects and joining civil society organisations.",
              "Kenya's political history includes the one-party state: Section 2A of the constitution made Kanu the sole party from 1982. Internal and external pressure led to the repeal of Section 2A in 1991 and the return of multiparty democracy, with the first multi-party general election held in 1992.",
              "The 2010 Constitution strengthened participation by allowing independent candidates, requiring public participation in legislation and creating space for citizens to petition Parliament and the courts. Women and youth participation remain challenges, including the two-thirds gender rule in elective bodies.",
              "Civic education empowers citizens to know their rights, duties and how government works. Civil society organisations, media and community groups act as watchdogs, mobilise citizens and demand accountability from leaders.",
            ],
            keyFacts: [
              {
                title: "One-party state",
                statement:
                  "Section 2A made Kanu the sole party from 1982 to 1991.",
              },
              {
                title: "Multiparty return",
                statement:
                  "Section 2A repealed in 1991; first multi-party election in 1992.",
              },
              {
                title: "Participation channels",
                statement:
                  "Voting, parties, barazas, petitions, social media, civil society.",
              },
              {
                title: "Two-thirds rule",
                statement:
                  "At least two-thirds of either gender in elective public bodies.",
              },
            ],
            workedExample: {
              problem: "Name three ways a citizen can participate in politics besides voting.",
              steps: [
                "Join a political party or campaign for a candidate.",
                "Attend barazas, sign petitions or engage on social media.",
              ],
              answer:
                "Joining a party, attending forums, signing petitions or civil society work",
            },
            commonMistakes: [
              "Thinking participation means only voting — many other channels exist",
              "Believing multiparty democracy began at independence — it returned in 1992",
              "Confusing civil society with government — NGOs are independent watchdogs",
            ],
            realLifeLink:
              "Kenyan youth use social media and community forums to hold leaders accountable; county public participation forums let citizens shape budgets.",
            diagrams: [governanceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Political participation",
              statement:
                "Citizens' involvement in political processes beyond voting.",
            },
            {
              kind: "definition",
              title: "Civil society",
              statement:
                "Non-governmental organisations that represent citizen interests.",
            },
            {
              kind: "principle",
              title: "Multiparty democracy",
              statement:
                "Multiple parties compete for power through elections.",
            },
            {
              kind: "property",
              title: "Civic education",
              statement:
                "Equips citizens with knowledge of rights, duties and government.",
            },
          ],
          questions: [
            q1(
              "hist11b-part-01",
              "foundation",
              "Political participation includes all of the following EXCEPT:",
              mcq(
                [
                  "Voting in elections",
                  "Joining a political party",
                  "Paying bribes to officials",
                  "Attending a baraza",
                ],
                2,
              ),
              "Paying bribes to officials",
              ["Bribery is corruption, not participation", "Identify the exception."],
            ),
            q1(
              "hist11b-part-02",
              "foundation",
              "Section 2A of the old Kenyan constitution created:",
              mcq(
                ["A multi-party state", "A one-party state", "Devolution", "A coalition government"],
                1,
              ),
              "A one-party state",
              ["Section 2A made Kanu the sole party", "Recall the provision."],
            ),
            q1(
              "hist11b-part-03",
              "foundation",
              "Multi-party democracy returned to Kenya in:",
              mcq(["1963", "1982", "1991/1992", "2010"], 2),
              "1991/1992",
              ["Section 2A was repealed in 1991; elections in 1992", "Recall the dates."],
            ),
            q1(
              "hist11b-part-04",
              "foundation",
              "A baraza is best described as:",
              mcq(
                [
                  "A government ministry",
                  "A community public meeting to discuss issues",
                  "A political party",
                  "A court of law",
                ],
                1,
              ),
              "A community public meeting to discuss issues",
              ["A baraza is a community forum", "Recall the meaning."],
            ),
            q1(
              "hist11b-part-05",
              "foundation",
              "Civil society organisations are:",
              mcq(
                [
                  "Government ministries",
                  "Non-governmental groups that represent citizen interests",
                  "Political parties only",
                  "Foreign armies",
                ],
                1,
              ),
              "Non-governmental groups that represent citizen interests",
              ["Civil society is non-governmental", "Recall the definition."],
            ),
            q1(
              "hist11b-part-06",
              "foundation",
              "Civic education helps citizens to:",
              mcq(
                [
                  "Avoid paying taxes",
                  "Know their rights, duties and how government works",
                  "Elect foreign leaders",
                  "Write laws",
                ],
                1,
              ),
              "Know their rights, duties and how government works",
              ["Civic education builds awareness", "Recall its purpose."],
            ),
            q1(
              "hist11b-part-07",
              "foundation",
              "The two-thirds gender rule in Kenya requires at least two-thirds of elective bodies to be:",
              mcq(
                ["Men", "Women", "Neither gender exceeding two-thirds", "Youth"],
                2,
              ),
              "Neither gender exceeding two-thirds",
              ["No gender should exceed two-thirds", "Recall the rule."],
            ),
            bq({
              key: "hist11b-part-08",
              difficulty: "standard",
              prompt: "State two ways citizens participate in politics besides voting.",
              answer: text([
                "joining political parties and campaigns; attending barazas, signing petitions, engaging on social media or joining civil society",
                "parties, barazas, petitions, social media, civil society",
              ]),
              finalAnswer:
                "Joining parties, attending forums and civil society engagement",
              steps: [
                ["Join parties or campaign for candidates", "State one way.", "M1"],
                ["Attend forums, sign petitions or join civil society", "State a second way.", "A1"],
              ],
            }),
            q1(
              "hist11b-part-09",
              "standard",
              "Section 2A of the Kenyan constitution was repealed in:",
              mcq(["1963", "1982", "1991", "2010"], 2),
              "1991",
              ["Section 2A was repealed in 1991", "Recall the repeal year."],
            ),
            q1(
              "hist11b-part-10",
              "standard",
              "The return of multiparty politics in Kenya was influenced by:",
              mcq(
                [
                  "Foreign invasion",
                  "Internal agitation and international pressure for democracy",
                  "A new currency",
                  "Devolution",
                ],
                1,
              ),
              "Internal agitation and international pressure for democracy",
              ["Pressure led to multiparty return", "Explain the cause."],
            ),
            q1(
              "hist11b-part-11",
              "standard",
              "Independent candidates were allowed under the 2010 Constitution to:",
              mcq(
                [
                  "Only contest by-elections",
                  "Contest elected positions without belonging to a party",
                  "Appoint governors",
                  "Write the budget",
                ],
                1,
              ),
              "Contest elected positions without belonging to a party",
              ["Independents can contest elected seats", "Recall the provision."],
            ),
            q1(
              "hist11b-part-12",
              "standard",
              "Petitioning Parliament is an example of:",
              mcq(
                [
                  "Electoral fraud",
                  "Citizen participation in law-making",
                  "Corruption",
                  "Judicial review only",
                ],
                1,
              ),
              "Citizen participation in law-making",
              ["Petitions let citizens influence laws", "Classify the action."],
            ),
            q1(
              "hist11b-part-13",
              "standard",
              "The media promotes political participation by:",
              mcq(
                [
                  "Hiding election information",
                  "Informing citizens, debating issues and holding leaders accountable",
                  "Only entertaining voters",
                  "Blocking social media",
                ],
                1,
              ),
              "Informing citizens, debating issues and holding leaders accountable",
              ["Media informs and scrutinises leaders", "Explain the media role."],
            ),
            bq({
              key: "hist11b-part-14",
              difficulty: "standard",
              prompt: "Explain the role of civil society in Kenyan democracy.",
              answer: text([
                "civil society watches government, educates citizens, advocates for rights, monitors elections and pushes for accountability",
                "watchdog, civic education, advocacy, election monitoring",
              ]),
              finalAnswer:
                "Civil society acts as a watchdog, educates citizens and demands accountability",
              steps: [
                ["Civil society monitors government and elections", "State one role.", "M1"],
                ["It educates citizens and advocates for rights", "State a second role.", "A1"],
              ],
            }),
            q1(
              "hist11b-part-15",
              "advanced",
              "Discuss two challenges to political participation in Kenya.",
              text([
                "voter apathy and lack of civic education; money politics and violence discourage participation; women and youth remain underrepresented",
                "apathy, money politics, violence, underrepresentation",
              ]),
              "Voter apathy, money politics and underrepresentation of women and youth",
              ["Identify barriers to participation", "Discuss the challenges."],
            ),
            q1(
              "hist11b-part-16",
              "foundation",
              "How did the repeal of Section 2A change Kenyan politics?",
              text([
                "it ended the one-party state and restored multiparty competition, allowing different parties to contest elections and compete for power",
                "it restored multiparty democracy and competition",
              ]),
              "It restored multiparty democracy and political competition",
              ["Repeal restored multiparty politics", "Explain the change."],
            ),
            q1(
              "hist11b-part-17",
              "advanced",
              "A student says: 'Politics is only for adults and politicians.' Refute this claim.",
              text([
                "politics affects everyone through taxes, schools and services; participation includes community work, petitions and voting at 18; youth can engage through forums and civil society",
                "politics affects all citizens; youth can participate through forums and civic work",
              ]),
              "Politics affects everyone; citizens including youth can participate in many ways",
              ["Refute the claim with participation examples", "Evaluate the statement."],
            ),
            q1(
              "hist11b-part-18",
              "standard",
              "Political parties in Kenya are required to be registered with the:",
              mcq(
                ["IEBC", "Registrar of Political Parties", "Supreme Court", "Treasury"],
                1,
              ),
              "Registrar of Political Parties",
              ["Parties register with the Registrar", "Recall the registrar."],
            ),
            q1(
              "hist11b-part-19",
              "foundation",
              "Volunteering for a community project is an example of:",
              mcq(
                ["Corruption", "Civic engagement", "Electoral fraud", "Judicial activism"],
                1,
              ),
              "Civic engagement",
              ["Community volunteering is civic engagement", "Classify the activity."],
            ),
            bq({
              key: "hist11b-part-20",
              difficulty: "standard",
              prompt:
                "Explain why the two-thirds gender rule is important for Kenyan democracy.",
              answer: text([
                "it ensures no gender dominates elective bodies; it promotes equal representation, diversity of views and inclusive decision-making",
                "it promotes gender balance and inclusive representation",
              ]),
              finalAnswer:
                "It ensures gender balance and inclusive representation in elective bodies",
              steps: [
                ["It prevents one gender dominating elective bodies", "State the purpose.", "M1"],
                ["It promotes inclusive and diverse decision-making", "State the benefit.", "A1"],
              ],
            }),
            q1(
              "hist11b-part-21",
              "advanced",
              "Evaluate the impact of social media on political participation in Kenya.",
              text([
                "positive — it widens access to information and lets citizens hold leaders accountable; negative — misinformation and hate speech can polarise and mislead voters",
                "widens participation but spreads misinformation and hate speech",
              ]),
              "Social media widens participation but also spreads misinformation and polarization",
              ["Weigh benefits and risks of social media", "Evaluate its impact."],
            ),
            q1(
              "hist11b-part-22",
              "standard",
              "The first multi-party general election in Kenya was held in:",
              mcq(["1963", "1982", "1992", "2010"], 2),
              "1992",
              ["The first multi-party election was in 1992", "Recall the year."],
            ),
            q1(
              "hist11b-part-23",
              "advanced",
              "Explain how public participation improves the quality of laws in Kenya.",
              text([
                "when citizens give views through petitions, forums and committees, laws reflect people's needs, gain legitimacy and reduce disputes after enactment",
                "public views make laws more relevant, legitimate and accepted",
              ]),
              "Public input makes laws more relevant, legitimate and accepted",
              ["Participation improves law quality and legitimacy", "Explain the benefit."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "human-rights-and-good-governance",
      title: "Human Rights and Good Governance",
      description:
        "Study human rights, national values and duties, and the principles of good governance and anti-corruption.",
      concepts: [
        makeConcept({
          slug: "human-rights-national-values-and-duties",
          title: "Human rights, national values and duties",
          summary:
            "Describe human rights categories, the Universal Declaration of Human Rights, national values and citizens' duties in Kenya.",
          lesson: {
            objectives: [
              "Describe the categories of human rights",
              "Explain the Universal Declaration of Human Rights",
              "State national values and citizens' duties",
            ],
            explanation: [
              "Human rights are entitlements every person has simply because they are human. They are universal, inalienable and indivisible. Kenya's Bill of Rights groups them into categories: civil and political rights (life, dignity, equality, expression), economic and social rights (education, health, housing), group rights for minorities and indigenous communities, and environmental rights including a clean and healthy environment.",
              "The Universal Declaration of Human Rights (UDHR) was adopted by the United Nations General Assembly in 1948. It declares that all human beings are born free and equal in dignity and rights. Kenya has ratified international instruments such as the ICCPR, ICESCR, CRC and CEDAW, which complement the domestic Bill of Rights.",
              "Rights can be limited only as the Constitution allows — the limitation must be reasonable, justifiable and proportionate. National values in Article 10 include patriotism, national unity, rule of law, democracy and participation, human dignity, good governance, integrity, transparency and accountability, and sustainable development.",
              "Rights come with duties. Citizens must respect the rights of others, obey the law, pay taxes, protect the environment, defend the country and participate in community development. National values guide both leaders and citizens in building a just society.",
            ],
            keyFacts: [
              {
                title: "UDHR",
                statement:
                  "Adopted by the UN General Assembly in 1948; all humans are born free and equal.",
              },
              {
                title: "Categories",
                statement:
                  "Civil-political, economic-social, group and environmental rights.",
              },
              {
                title: "Article 10 values",
                statement:
                  "Patriotism, unity, rule of law, integrity, transparency, accountability.",
              },
              {
                title: "Limitation",
                statement:
                  "Rights may be limited only reasonably and justifiably under Article 24.",
              },
            ],
            workedExample: {
              problem: "Classify 'the right to education' under the Bill of Rights.",
              steps: [
                "Education relates to economic and social rights.",
                "It is also listed under socio-economic rights in Chapter Four.",
              ],
              answer: "Economic and social right",
            },
            commonMistakes: [
              "Thinking rights are absolute — they may be limited reasonably under Article 24",
              "Believing rights apply only to citizens — many also apply to all persons",
              "Ignoring duties that accompany rights — citizens must respect others' rights",
            ],
            realLifeLink:
              "Kenyan courts have enforced the right to a clean environment and health; Article 42 has been used to challenge pollution.",
            diagrams: [rightsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Human right",
              statement:
                "An entitlement every person has by virtue of being human.",
            },
            {
              kind: "definition",
              title: "UDHR",
              statement:
                "1948 UN declaration that all humans are born free and equal in rights.",
            },
            {
              kind: "principle",
              title: "Limitations",
              statement:
                "Rights may be limited only reasonably, justifiably and proportionately.",
            },
            {
              kind: "property",
              title: "National values",
              statement:
                "Article 10 principles that bind leaders and citizens alike.",
            },
          ],
          questions: [
            q1(
              "hist11b-hr-01",
              "foundation",
              "The Universal Declaration of Human Rights was adopted in:",
              mcq(["1919", "1945", "1948", "1963"], 2),
              "1948",
              ["The UDHR was adopted in 1948", "Recall the year."],
            ),
            q1(
              "hist11b-hr-02",
              "foundation",
              "The UDHR was adopted by:",
              mcq(
                ["The African Union", "The United Nations General Assembly", "The International Court of Justice", "NATO"],
                1,
              ),
              "The United Nations General Assembly",
              ["The UN General Assembly adopted it", "Recall the body."],
            ),
            q1(
              "hist11b-hr-03",
              "foundation",
              "Human rights are described as 'inalienable', meaning they:",
              mcq(
                [
                  "Can be sold to others",
                  "Cannot be taken away",
                  "Only apply to citizens",
                  "Expire after elections",
                ],
                1,
              ),
              "Cannot be taken away",
              ["Inalienable means they cannot be taken away", "Recall the meaning."],
            ),
            q1(
              "hist11b-hr-04",
              "foundation",
              "The right to education falls under which category of rights?",
              mcq(
                ["Civil and political", "Economic and social", "Group rights only", "Trade rights"],
                1,
              ),
              "Economic and social",
              ["Education is an economic and social right", "Classify the right."],
            ),
            q1(
              "hist11b-hr-05",
              "foundation",
              "The right to a clean and healthy environment is found in:",
              mcq(["Article 10", "Article 42", "Article 88", "Article 163"], 1),
              "Article 42",
              ["Article 42 guarantees a clean environment", "Recall the article."],
            ),
            q1(
              "hist11b-hr-06",
              "foundation",
              "National values in the Constitution are listed in:",
              mcq(["Article 10", "Article 24", "Article 42", "Article 88"], 0),
              "Article 10",
              ["Article 10 lists national values", "Recall the article."],
            ),
            q1(
              "hist11b-hr-07",
              "foundation",
              "Which of the following is a national value under Article 10?",
              mcq(
                ["Corruption", "Integrity", "Nepotism", "Vigilantism"],
                1,
              ),
              "Integrity",
              ["Integrity is a national value", "Identify the value."],
            ),
            bq({
              key: "hist11b-hr-08",
              difficulty: "standard",
              prompt: "Name two categories of rights in the Kenyan Bill of Rights.",
              answer: text([
                "civil and political rights; economic and social rights; also group rights and environmental rights",
                "civil-political, economic-social, group, environmental",
              ]),
              finalAnswer:
                "Civil and political rights and economic and social rights",
              steps: [
                ["Civil and political rights include life, dignity and expression", "State one category.", "M1"],
                ["Economic and social rights include education, health and housing", "State a second category.", "A1"],
              ],
            }),
            q1(
              "hist11b-hr-09",
              "standard",
              "The UDHR states that all human beings are born:",
              mcq(
                ["Equal in wealth", "Free and equal in dignity and rights", "Subject to kings", "Unequal by birth"],
                1,
              ),
              "Free and equal in dignity and rights",
              ["UDHR affirms equal dignity and rights", "Recall the declaration."],
            ),
            q1(
              "hist11b-hr-10",
              "standard",
              "Rights in Kenya may be limited only when the limitation is:",
              mcq(
                [
                  "Arbitrary",
                  "Reasonable, justifiable and proportionate",
                  "Secret",
                  "Permanent",
                ],
                1,
              ),
              "Reasonable, justifiable and proportionate",
              ["Limitations must be reasonable and proportionate", "Recall Article 24."],
            ),
            q1(
              "hist11b-hr-11",
              "standard",
              "Which international instrument protects the rights of the child?",
              mcq(
                ["ICCPR", "CRC", "ICESCR", "CEDAW"],
                1,
              ),
              "CRC",
              ["The CRC protects children's rights", "Identify the instrument."],
            ),
            q1(
              "hist11b-hr-12",
              "standard",
              "CEDAW is an international instrument on:",
              mcq(
                [
                  "Children's rights",
                  "Elimination of discrimination against women",
                  "Refugee rights",
                  "Labour rights only",
                ],
                1,
              ),
              "Elimination of discrimination against women",
              ["CEDAW concerns women's rights", "Recall the instrument."],
            ),
            q1(
              "hist11b-hr-13",
              "standard",
              "A citizen's duty that accompanies rights includes:",
              mcq(
                ["Avoiding all laws", "Respecting the rights of others", "Refusing to vote", "Paying no taxes"],
                1,
              ),
              "Respecting the rights of others",
              ["Citizens must respect others' rights", "Recall the duty."],
            ),
            bq({
              key: "hist11b-hr-14",
              difficulty: "standard",
              prompt: "State two national values under Article 10 of the Constitution.",
              answer: text([
                "patriotism and national unity; also rule of law, democracy, human dignity, good governance, integrity, transparency, accountability, sustainable development",
                "patriotism, unity, rule of law, integrity, transparency",
              ]),
              finalAnswer: "Patriotism and national unity",
              steps: [
                ["Patriotism and national unity are national values", "State one value.", "B1"],
                ["Rule of law, integrity and transparency are also values", "State a second value.", "B1"],
              ],
            }),
            q1(
              "hist11b-hr-15",
              "advanced",
              "Explain the relationship between rights and duties of citizens.",
              text([
                "rights entitle citizens to freedoms and services while duties require them to respect others' rights, obey laws and contribute to society; both are needed for a just society",
                "rights need duties so freedoms do not harm others",
              ]),
              "Rights must be balanced with duties so freedoms do not harm others",
              ["Explain the rights-duties balance", "Analyse the relationship."],
            ),
            q1(
              "hist11b-hr-16",
              "standard",
              "Why are human rights called 'universal'?",
              text([
                "because they apply to every person everywhere regardless of nationality, race, religion or status",
                "they apply to all people everywhere",
              ]),
              "They apply to every person regardless of nationality or status",
              ["Universal means for all people", "Explain universality."],
            ),
            q1(
              "hist11b-hr-17",
              "advanced",
              "A government wants to ban all peaceful protests. Is this constitutional?",
              text([
                "no — peaceful assembly is a constitutional right; any limitation must be reasonable and justifiable under Article 24; a blanket ban is disproportionate",
                "no — it violates freedom of assembly unless reasonably limited",
              ]),
              "No — a blanket ban violates freedom of assembly; limitations must be reasonable",
              ["Apply Article 24 to the ban", "Evaluate constitutionality."],
            ),
            bq({
              key: "hist11b-hr-18",
              difficulty: "advanced",
              prompt:
                "Discuss how national values in Article 10 promote good governance in Kenya.",
              answer: text([
                "values like rule of law, integrity, transparency and accountability bind leaders and officials; they guide laws and decisions and provide standards citizens can use to judge government",
                "national values set standards for leaders and guide accountable governance",
              ]),
              finalAnswer:
                "Article 10 values bind leaders to principles of integrity, transparency and accountability",
              steps: [
                ["Article 10 binds all state organs and public officers", "State the binding nature.", "M1"],
                ["Values like integrity and transparency set governance standards", "State the effect.", "A1"],
              ],
            }),
            q1(
              "hist11b-hr-19",
              "standard",
              "Which of the following is an environmental right?",
              mcq(
                ["Right to vote", "Right to a clean and healthy environment", "Right to bear arms", "Right to own land only"],
                1,
              ),
              "Right to a clean and healthy environment",
              ["Environmental rights include a clean environment", "Identify the right."],
            ),
            q1(
              "hist11b-hr-20",
              "foundation",
              "Group rights in the Bill of Rights protect:",
              mcq(
                ["Only government officials", "Minorities and indigenous communities", "Foreign investors", "The military"],
                1,
              ),
              "Minorities and indigenous communities",
              ["Group rights protect minorities", "Recall the category."],
            ),
            q1(
              "hist11b-hr-21",
              "standard",
              "Kenya has ratified international human rights instruments such as:",
              mcq(
                ["Only the UDHR", "ICCPR, ICESCR, CRC and CEDAW", "The Geneva Conventions only", "No instruments"],
                1,
              ),
              "ICCPR, ICESCR, CRC and CEDAW",
              ["Kenya ratified several UN conventions", "Recall the instruments."],
            ),
            q1(
              "hist11b-hr-22",
              "advanced",
              "Explain why rights must be balanced with responsibilities.",
              text([
                "unlimited rights could harm others; responsibilities like respecting others' rights and obeying laws ensure freedoms serve society without causing harm",
                "responsibilities prevent rights from harming others",
              ]),
              "Responsibilities prevent rights from harming others and maintain order",
              ["Balance rights with duties for a just society", "Explain the balance."],
            ),
            q1(
              "hist11b-hr-23",
              "advanced",
              "Evaluate the statement: 'Human rights are only for adults.'",
              text([
                "false — rights are universal and apply to children too; instruments like the CRC specifically protect children, and the Constitution protects everyone",
                "false — children have rights protected by the CRC and the Constitution",
              ]),
              "False — children have rights protected by the CRC and the Constitution",
              ["Refute with children's rights evidence", "Evaluate the claim."],
            ),
          ],
        }),
        makeConcept({
          slug: "good-governance-and-anti-corruption",
          title: "Good governance and anti-corruption",
          summary:
            "Describe the principles of good governance, forms of corruption and the institutions that fight it in Kenya.",
          lesson: {
            objectives: [
              "Define good governance and its principles",
              "Identify forms and effects of corruption",
              "Describe anti-corruption institutions and prevention measures",
            ],
            explanation: [
              "Good governance is the manner in which power is exercised to manage a country's economic and social resources for development. It is characterised by accountability, transparency, rule of law, participation, responsiveness, effectiveness, equity and consensus.",
              "Corruption is the abuse of entrusted power for private gain. Forms include bribery, embezzlement, nepotism, kickbacks, ghost workers, procurement fraud and land grabbing. Corruption undermines development, deepens poverty and inequality, fuels insecurity and erodes public trust.",
              "Kenya has anti-corruption institutions: the Ethics and Anti-Corruption Commission (EACC) investigates and prosecutes corruption; the Director of Public Prosecutions prosecutes cases; the Auditor-General audits public accounts; and the judiciary enforces the law. The EACC receives reports from the public.",
              "Preventing corruption requires merit-based recruitment, transparent procurement, access to information, whistleblower protection, civic education and active citizen participation. The Access to Information Act 2016 and Whistleblower Protection Act 2016 support transparency and reporting.",
            ],
            keyFacts: [
              {
                title: "Good governance",
                statement:
                  "Exercise of power for development through accountability, transparency and participation.",
              },
              {
                title: "Corruption",
                statement:
                  "Abuse of entrusted power for private gain.",
              },
              {
                title: "EACC",
                statement:
                  "Ethics and Anti-Corruption Commission investigates and prosecutes corruption.",
              },
              {
                title: "Prevention",
                statement:
                  "Transparency, merit recruitment, whistleblower protection, public participation.",
              },
            ],
            workedExample: {
              problem: "A clerk demands a bribe to issue a certificate. What is this and which institution handles it?",
              steps: [
                "Demanding payment for a service is bribery/corruption.",
                "It should be reported to the EACC or police.",
              ],
              answer:
                "Bribery — report it to the EACC or police",
            },
            commonMistakes: [
              "Thinking corruption only involves ministers — it happens at all levels",
              "Believing anti-corruption is only the state's job — citizens must report and avoid it",
              "Confusing transparency with secrecy — openness is the goal",
            ],
            realLifeLink:
              "Kenyan citizens can report corruption to the EACC via phone, email or its offices; the 'Nakisi' reporting platforms help whistleblowers.",
            diagrams: [governanceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Good governance",
              statement:
                "Transparent, accountable and participatory management of public affairs.",
            },
            {
              kind: "definition",
              title: "Corruption",
              statement:
                "Abuse of entrusted power for private gain.",
            },
            {
              kind: "property",
              title: "Principles",
              statement:
                "Accountability, transparency, rule of law, participation, responsiveness.",
            },
            {
              kind: "principle",
              title: "Anti-corruption",
              statement:
                "Institutions and laws that investigate, prosecute and prevent corruption.",
            },
          ],
          questions: [
            q1(
              "hist11b-gov-01",
              "foundation",
              "Corruption is best defined as:",
              mcq(
                [
                  "Honest public service",
                  "Abuse of entrusted power for private gain",
                  "Paying taxes",
                  "Volunteering",
                ],
                1,
              ),
              "Abuse of entrusted power for private gain",
              ["Corruption is abuse of power for gain", "Recall the definition."],
            ),
            q1(
              "hist11b-gov-02",
              "foundation",
              "The Ethics and Anti-Corruption Commission is abbreviated as:",
              mcq(["IEBC", "EACC", "CAK", "DPP"], 1),
              "EACC",
              ["EACC stands for Ethics and Anti-Corruption Commission", "Recall the abbreviation."],
            ),
            q1(
              "hist11b-gov-03",
              "foundation",
              "Which of the following is a form of corruption?",
              mcq(
                ["Paying taxes", "Embezzling public funds", "Voting in elections", "Serving on a committee"],
                1,
              ),
              "Embezzling public funds",
              ["Embezzlement is corruption", "Identify the form."],
            ),
            q1(
              "hist11b-gov-04",
              "foundation",
              "Good governance requires leaders to be:",
              mcq(
                ["Secretive", "Accountable and transparent", "Corrupt", "Absent"],
                1,
              ),
              "Accountable and transparent",
              ["Good governance means accountability and transparency", "Recall the principle."],
            ),
            q1(
              "hist11b-gov-05",
              "foundation",
              "The Auditor-General's role is to:",
              mcq(
                [
                  "Make laws",
                  "Audit public accounts and report on public spending",
                  "Conduct elections",
                  "Appoint judges",
                ],
                1,
              ),
              "Audit public accounts and report on public spending",
              ["The Auditor-General audits public accounts", "Recall the role."],
            ),
            q1(
              "hist11b-gov-06",
              "foundation",
              "Transparency in governance means:",
              mcq(
                [
                  "Hiding information",
                  "Making decisions and budgets open to the public",
                  "Ignoring the law",
                  "Secret deals",
                ],
                1,
              ),
              "Making decisions and budgets open to the public",
              ["Transparency means openness", "Recall the meaning."],
            ),
            q1(
              "hist11b-gov-07",
              "foundation",
              "Citizens can report corruption to:",
              mcq(
                ["Only the President", "The EACC or police", "Foreign embassies", "Nobody"],
                1,
              ),
              "The EACC or police",
              ["Corruption can be reported to EACC or police", "Recall reporting channels."],
            ),
            bq({
              key: "hist11b-gov-08",
              difficulty: "standard",
              prompt: "State two principles of good governance.",
              answer: text([
                "accountability and transparency; also rule of law, participation, responsiveness, effectiveness, equity and consensus",
                "accountability, transparency, rule of law, participation",
              ]),
              finalAnswer: "Accountability and transparency",
              steps: [
                ["Accountability and transparency are principles", "State one principle.", "B1"],
                ["Rule of law and participation are also principles", "State a second principle.", "B1"],
              ],
            }),
            q1(
              "hist11b-gov-09",
              "standard",
              "Nepotism in public service refers to:",
              mcq(
                [
                  "Hiring relatives regardless of merit",
                  "Paying taxes",
                  "Voting fairly",
                  "Publishing budgets",
                ],
                0,
              ),
              "Hiring relatives regardless of merit",
              ["Nepotism is favouring relatives", "Recall the term."],
            ),
            q1(
              "hist11b-gov-10",
              "standard",
              "A 'ghost worker' is:",
              mcq(
                [
                  "A real employee",
                  "A non-existent employee on the payroll",
                  "A volunteer",
                  "A judge",
                ],
                1,
              ),
              "A non-existent employee on the payroll",
              ["Ghost workers are fictitious employees", "Recall the term."],
            ),
            q1(
              "hist11b-gov-11",
              "standard",
              "The Director of Public Prosecutions (DPP) is responsible for:",
              mcq(
                ["Investigating corruption", "Prosecuting criminal cases including corruption", "Conducting elections", "Setting salaries"],
                1,
              ),
              "Prosecuting criminal cases including corruption",
              ["The DPP prosecutes cases", "Recall the role."],
            ),
            q1(
              "hist11b-gov-12",
              "standard",
              "The Whistleblower Protection Act protects:",
              mcq(
                [
                  "Only politicians",
                  "People who report corruption and wrongdoing",
                  "Foreign spies",
                  "No one",
                ],
                1,
              ),
              "People who report corruption and wrongdoing",
              ["Whistleblowers are protected", "Recall the Act."],
            ),
            q1(
              "hist11b-gov-13",
              "standard",
              "The Access to Information Act promotes:",
              mcq(
                [
                  "Government secrecy",
                  "Citizens' right to access public information",
                  "Corruption",
                  "Censorship",
                ],
                1,
              ),
              "Citizens' right to access public information",
              ["The Act enables access to information", "Recall the Act."],
            ),
            bq({
              key: "hist11b-gov-14",
              difficulty: "standard",
              prompt: "Give two effects of corruption on society.",
              answer: text([
                "it undermines development and deepens poverty; it erodes public trust and fuels inequality and insecurity",
                "poverty, inequality, lost trust, insecurity",
              ]),
              finalAnswer:
                "Corruption deepens poverty, inequality and erodes public trust",
              steps: [
                ["Corruption undermines development and deepens poverty", "State one effect.", "M1"],
                ["It erodes trust and fuels inequality and insecurity", "State a second effect.", "A1"],
              ],
            }),
            q1(
              "hist11b-gov-15",
              "advanced",
              "Explain why merit-based recruitment helps fight corruption.",
              text([
                "it ensures jobs go to qualified people rather than relatives or buyers of office; it reduces nepotism and builds a professional public service",
                "merit hiring reduces nepotism and professionalises the service",
              ]),
              "Merit-based recruitment reduces nepotism and professionalises public service",
              ["Explain the anti-corruption mechanism", "Analyse the practice."],
            ),
            q1(
              "hist11b-gov-16",
              "standard",
              "Discuss two ways citizens can help fight corruption.",
              text([
                "report corruption to the EACC or police; refuse to pay bribes and demand receipts; participate in public processes and support whistleblowers",
                "report corruption, refuse bribes, participate in governance",
              ]),
              "Report corruption, refuse bribes and participate in public processes",
              ["Identify citizen actions against corruption", "Discuss citizen roles."],
            ),
            q1(
              "hist11b-gov-17",
              "advanced",
              "A county officer demands money to process a permit. What should a citizen do?",
              text([
                "refuse to pay, report the demand to the EACC or police and keep evidence; paying bribes encourages more corruption",
                "refuse and report to EACC or police",
              ]),
              "Refuse to pay and report the officer to the EACC or police",
              ["Apply anti-corruption action", "Respond appropriately."],
            ),
            bq({
              key: "hist11b-gov-18",
              difficulty: "advanced",
              prompt:
                "Evaluate the effectiveness of Kenya's anti-corruption institutions.",
              answer: text([
                "institutions like EACC, DPP and the Auditor-General exist and have prosecuted cases, but corruption persists due to weak enforcement, political interference and low conviction rates; effectiveness depends on independence and citizen support",
                "institutions exist but enforcement and political interference limit effectiveness",
              ]),
              finalAnswer:
                "Anti-corruption institutions exist but face enforcement and interference challenges",
              steps: [
                ["Institutions like EACC and DPP have investigated and prosecuted cases", "State what exists.", "M1"],
                ["Weak enforcement and political interference limit their impact", "State the limitation.", "A1"],
              ],
              notes: ["Accept balanced evaluation."],
            }),
            q1(
              "hist11b-gov-19",
              "standard",
              "Which principle of good governance means leaders answer for their actions?",
              mcq(
                ["Transparency", "Accountability", "Equity", "Efficiency"],
                1,
              ),
              "Accountability",
              ["Accountability means answering for actions", "Identify the principle."],
            ),
            q1(
              "hist11b-gov-20",
              "foundation",
              "Good governance aims at:",
              mcq(
                [
                  "Maximising leaders' wealth",
                  "Development and serving the people's needs",
                  "Hiding public funds",
                  "Eliminating elections",
                ],
                1,
              ),
              "Development and serving the people's needs",
              ["Good governance serves development", "Recall the aim."],
            ),
            q1(
              "hist11b-gov-21",
              "standard",
              "Which institution audits government accounts in Kenya?",
              mcq(["EACC", "Auditor-General", "IEBC", "CAK"], 1),
              "Auditor-General",
              ["The Auditor-General audits accounts", "Identify the office."],
            ),
            q1(
              "hist11b-gov-22",
              "advanced",
              "Explain how transparency supports accountability in government.",
              text([
                "when budgets and decisions are open, citizens and auditors can scrutinise them; this exposes corruption and forces leaders to justify their actions",
                "openness lets citizens and auditors check leaders' actions",
              ]),
              "Openness lets citizens and auditors check leaders' actions",
              ["Transparency enables scrutiny and accountability", "Explain the link."],
            ),
            q1(
              "hist11b-gov-23",
              "advanced",
              "Evaluate the statement: 'Corruption is only a problem of the rich and powerful.'",
              text([
                "false — corruption occurs at all levels from petty bribery to grand theft; it affects everyone through higher costs, poorer services and lost taxes",
                "false — corruption happens at all levels and harms everyone",
              ]),
              "False — corruption occurs at all levels and harms everyone",
              ["Refute with examples and effects", "Evaluate the claim."],
            ),
          ],
        }),
      ],
    },
  ],
};
