import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 8 Social Studies (Junior School), expansion strand A.
 * Strand: Democracy, Citizenship, Rights, Peace and Regional Cooperation.
 * Covers Kenya's Constitution and governance, citizenship and national
 * values, human rights, peaceful conflict resolution and safety, population
 * and settlement patterns, and Kenya's regional cooperation. The existing
 * Grade 8 strands cover environment/development and economic activities and
 * trade, so this strand avoids repeating those topics. */

const lawFlow = flow(
  "How a bill becomes law in Kenya",
  [
    [
      "Bill introduced",
      "A member of Parliament or the executive introduces a proposed law.",
    ],
    [
      "Committee and readings",
      "Committees examine it and Parliament debates it in three readings.",
    ],
    [
      "Presidential assent",
      "The President signs it into law or refers it back to Parliament.",
    ],
    ["Gazetted", "The new law is published and becomes enforceable."],
  ],
  { caption: "Parliament makes laws and the President gives final assent." },
);

const electionCycle = ring(
  "Kenya's election cycle",
  [
    ["Voter registration", "Eligible citizens register to vote."],
    ["Campaigns", "Candidates explain their manifestos to the public."],
    ["Voting", "Citizens choose leaders in a free and fair election."],
    ["Results", "Votes are counted and winners announced."],
    [
      "New government",
      "Leaders take office and serve until the next election.",
    ],
  ],
  {
    centre: "Every five years",
    caption: "Elections renew leadership and accountability.",
  },
);

const devolutionNet = net(
  "National and county government",
  [
    ["national", "National government", 0.5, 0.15, "cog", "store"],
    ["counties", "47 counties", 0.5, 0.5, "house", "store"],
    ["citizens", "Citizens", 0.5, 0.85, "people", "result"],
  ],
  [
    ["national", "counties", "devolved powers", { bend: -0.08 }],
    ["national", "citizens", "national services", { bend: 0.08 }],
    ["counties", "citizens", "local services", { bend: -0.08 }],
    ["citizens", "counties", "elect leaders", { bend: 0.08 }],
  ],
  [
    [
      "National level",
      "Handles defence, foreign affairs, currency and national policy.",
    ],
    [
      "County level",
      "Delivers local services such as markets, local roads and county programmes.",
    ],
    ["Citizens", "Vote, participate and receive services from both levels."],
  ],
  { caption: "Devolution brings government closer to the people." },
);

const nationalValuesFlow = ring(
  "The cycle of good citizenship",
  [
    ["Learn", "Know your rights, duties and national values."],
    ["Respect", "Treat people, property and public places with respect."],
    ["Serve", "Do your duties at home, school and in the community."],
    ["Build", "Help make your family, school and nation better."],
  ],
  {
    centre: "Citizenship",
    caption: "Good citizenship is a continuing practice.",
  },
);

const rightsTable = table(
  ["Category", "Examples", "Why it matters"],
  [
    [
      "Civil and political",
      "Freedom of speech, voting, fair trial",
      "Protects participation and justice",
    ],
    [
      "Economic",
      "Right to work, own property, fair wages",
      "Supports dignity and livelihood",
    ],
    [
      "Social",
      "Education, health care, housing",
      "Improves wellbeing and opportunity",
    ],
    [
      "Cultural",
      "Language, religion, cultural practice",
      "Preserves identity and diversity",
    ],
  ],
  "Categories of human rights",
);

const rightsFlow = ring(
  "Rights and responsibilities in balance",
  [
    ["Rights", "Every person is entitled to dignity and basic freedoms."],
    ["Responsibilities", "People must respect the rights of others."],
    ["Respect", "Fair treatment makes rights possible for all."],
    ["Community", "A just community protects and fulfils rights."],
  ],
  {
    centre: "Balance",
    caption: "Rights are strongest when matched with responsibilities.",
  },
);

const peaceFlow = flow(
  "Steps for peaceful conflict resolution",
  [
    ["Identify", "Understand the cause and facts of the disagreement."],
    ["Talk", "Let each side explain its view without interrupting."],
    ["Negotiate", "Find common ground and possible solutions."],
    ["Mediate", "A neutral person helps both sides reach agreement."],
    ["Reconcile", "Repair the relationship and prevent future conflict."],
  ],
  { caption: "Peaceful resolution protects relationships and public order." },
);

const disasterFlow = flow(
  "Steps in disaster response",
  [
    ["Prepare", "Know hazards, agree escape routes and keep a disaster kit."],
    ["Warn", "Share warnings quickly and move people to safer places."],
    ["Respond", "Search, rescue, give first aid and protect lives."],
    ["Recover", "Provide food, water, shelter and restore services."],
    ["Review", "Learn lessons and improve future preparedness."],
  ],
  { caption: "Prepared communities suffer less and recover faster." },
);

const populationTable = table(
  ["Measure", "Meaning", "Example"],
  [
    [
      "Population",
      "Total people in an area",
      "Kenya has over 50 million people",
    ],
    [
      "Density",
      "People per square kilometre",
      "A town may have 2,000 people per km²",
    ],
    [
      "Growth",
      "Increase through births, deaths and migration",
      "More births than deaths raises population",
    ],
    ["Census", "Official count of people and homes", "Held every ten years"],
  ],
  "Population measures used in Kenya",
);

const populationNet = net(
  "How Kenya's population changes",
  [
    ["births", "Births", 0.15, 0.25, "baby", "process"],
    ["immigration", "Immigration", 0.15, 0.75, "people", "process"],
    ["population", "Population", 0.5, 0.5, "people", "store"],
    ["deaths", "Deaths", 0.85, 0.25, "skull", "process"],
    ["emigration", "Emigration", 0.85, 0.75, "people", "process"],
  ],
  [
    ["births", "population", "increase"],
    ["immigration", "population", "increase"],
    ["population", "deaths", "decrease"],
    ["population", "emigration", "decrease"],
  ],
  [
    ["Natural increase", "Population grows when births exceed deaths."],
    [
      "Migration",
      "People moving in add to population; people moving out reduce it.",
    ],
    [
      "Net change",
      "Population change equals natural increase plus net migration.",
    ],
  ],
  { caption: "Population is a balance of births, deaths and migration." },
);

const settlementFlow = flow(
  "How settlements grow",
  [
    ["Village", "Families live near farms and a few services."],
    ["Trading centre", "A market and shops attract more people."],
    ["Town", "Schools, clinics, transport and businesses develop."],
    ["City", "Many services, industries and a large population."],
  ],
  { caption: "Settlements grow when people, trade and services increase." },
);

const eacTable = table(
  ["Body", "Members or focus", "Main purpose"],
  [
    [
      "East African Community",
      "Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DR Congo, Somalia",
      "Regional trade, security and development",
    ],
    [
      "IGAD",
      "Horn of Africa countries including Kenya",
      "Peace, drought response and cooperation",
    ],
    [
      "African Union",
      "African countries",
      "Unity, peace and development across Africa",
    ],
  ],
  "Regional and continental bodies Kenya belongs to",
);

const eacFlow = flow(
  "How regional cooperation works",
  [
    [
      "Shared need",
      "Countries face a common problem such as trade barriers or drought.",
    ],
    [
      "Agreement",
      "Leaders sign treaties or create organisations to address it.",
    ],
    [
      "Joint action",
      "Projects, meetings and policies are carried out together.",
    ],
    ["Shared benefit", "All members gain jobs, security, markets or services."],
  ],
  { caption: "Cooperation turns shared problems into shared solutions." },
);

/* ------------------------------------------------------------------ */
/* Strand: Democracy, Citizenship, Rights, Peace and Regional Cooperation */
/* ------------------------------------------------------------------ */

export const socialStudies8ExpandA: StrandSeed = {
  slug: "democracy-citizenship-rights-peace-and-regional-cooperation",
  title: "Democracy, Citizenship, Rights, Peace and Regional Cooperation",
  subStrands: [
    {
      slug: "democracy-citizenship-and-governance",
      title: "Democracy, Citizenship and Governance",
      description:
        "Explain Kenya's Constitution, devolution, elections, citizenship and national values.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kenyas-constitution-and-governance",
          title: "Kenya's Constitution and governance",
          summary:
            "Describe the Constitution, separation of powers, devolution and how laws are made.",
          lesson: {
            objectives: [
              "Define the Constitution and explain why it is supreme",
              "Describe the national and county levels of government",
              "Explain how bills become laws and how elections renew leadership",
            ],
            explanation: [
              "The Constitution of Kenya 2010 is the supreme law of the land. It sets out the rights of citizens, the powers of government and the values Kenya should follow. Any law that contradicts the Constitution is invalid.",
              "Government power is shared between the national government and 47 county governments. Devolution means powers and resources are transferred to counties so that local needs, such as markets, local roads and county services, can be handled closer to the people.",
              "The three arms of government are the executive, which implements laws; the legislature, which makes laws; and the judiciary, which interprets laws and settles disputes. The arms check each other so that no one becomes too powerful.",
              "A bill becomes law after introduction, committee review, three readings in Parliament, presidential assent and publication in the Kenya Gazette. Elections are held every five years so citizens can choose leaders and remove those who fail to serve well.",
            ],
            keyFacts: [
              {
                title: "Constitution",
                statement:
                  "The supreme law that limits government and protects citizens.",
              },
              {
                title: "Devolution",
                statement:
                  "Transfer of powers and resources from national to county governments.",
              },
              {
                title: "Three arms",
                statement:
                  "Executive, legislature and judiciary share and check power.",
              },
              {
                title: "Bill to law",
                statement:
                  "Introduction, committee review, readings, assent and gazetting.",
              },
            ],
            workedExample: {
              problem:
                "A county assembly wants to pass a law controlling local market fees. Which level of government handles this and why?",
              steps: [
                "Market fees are a local service issue.",
                "County governments handle local services, so the county assembly acts.",
              ],
              answer:
                "The county government, because markets are a local service",
            },
            commonMistakes: [
              "Thinking the President can make any law alone — Parliament must pass it",
              "Believing counties have no real powers — devolution gives them real responsibilities",
              "Assuming elections are only about voting — they also allow citizens to remove poor leaders",
            ],
            realLifeLink:
              "Kenya's 2010 Constitution introduced counties so services like health, markets and local roads could be managed nearer to communities.",
            diagrams: [lawFlow, electionCycle, devolutionNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Constitution",
              statement:
                "The supreme law that governs the country and limits government power.",
            },
            {
              kind: "principle",
              title: "Devolution",
              statement:
                "Powers and resources are shared between national and county governments.",
            },
            {
              kind: "principle",
              title: "Checks and balances",
              statement:
                "The executive, legislature and judiciary monitor each other.",
            },
          ],
          questions: [
            q1(
              "ss8a-const-01",
              "foundation",
              "What is the Constitution of Kenya?",
              mcq(
                [
                  "A story about Kenya's history",
                  "The supreme law that governs the country",
                  "A list of market prices",
                  "A school timetable",
                ],
                1,
              ),
              "The supreme law that governs the country",
              ["Recall that the Constitution is Kenya's highest law."],
            ),
            q1(
              "ss8a-const-02",
              "foundation",
              "According to the Constitution, any law that contradicts it is:",
              mcq(["Valid", "Invalid", "Stronger", "Optional"], 1),
              "Invalid",
              ["The Constitution is supreme over other laws."],
            ),
            q1(
              "ss8a-const-03",
              "foundation",
              "The Constitution is important mainly because it:",
              mcq(
                [
                  "Helps leaders stay in power forever",
                  "Limits government power and protects citizens' rights",
                  "Only lists government buildings",
                  "Replaces all courts",
                ],
                1,
              ),
              "Limits government power and protects citizens' rights",
              ["It controls government and protects the people."],
            ),
            q1(
              "ss8a-const-04",
              "foundation",
              "Devolution means:",
              mcq(
                [
                  "Giving all power to the President",
                  "Transferring powers and resources to county governments",
                  "Ending all elections",
                  "Closing all markets",
                ],
                1,
              ),
              "Transferring powers and resources to county governments",
              ["Devolution brings government closer to local people."],
            ),
            q1(
              "ss8a-const-05",
              "foundation",
              "How many counties does Kenya have?",
              num(47, "counties"),
              "47 counties",
              ["Kenya is divided into 47 counties under devolution."],
            ),
            q1(
              "ss8a-const-06",
              "foundation",
              "Who is the head of a county government in Kenya?",
              mcq(
                [
                  "The President",
                  "The Governor",
                  "The Chief Justice",
                  "The Speaker",
                ],
                1,
              ),
              "The Governor",
              ["Each county has its own governor."],
            ),
            q1(
              "ss8a-const-07",
              "foundation",
              "The three arms of government in Kenya are:",
              mcq(
                [
                  "Police, army and prison",
                  "Executive, legislature and judiciary",
                  "Schools, hospitals and markets",
                  "Banks, shops and farms",
                ],
                1,
              ),
              "Executive, legislature and judiciary",
              ["The Constitution separates government into three arms."],
            ),
            q1(
              "ss8a-const-08",
              "foundation",
              "The judiciary must be independent so that it can:",
              mcq(
                [
                  "Always agree with the President",
                  "Interpret laws fairly without pressure from politicians",
                  "Make market prices",
                  "Collect taxes",
                ],
                1,
              ),
              "Interpret laws fairly without pressure from politicians",
              ["Courts must be free to decide cases fairly."],
            ),
            q1(
              "ss8a-const-09",
              "foundation",
              "Study the diagram. Which step is missing before the law is gazetted?",
              mcq(
                [
                  "Voting in an election",
                  "Presidential assent",
                  "Paying taxes",
                  "Planting trees",
                ],
                1,
              ),
              "Presidential assent",
              ["The President must assent before gazetting."],
              flow("How a bill becomes law in Kenya", [
                [
                  "Bill introduced",
                  "A member or the executive introduces a proposed law.",
                ],
                [
                  "Committee and readings",
                  "Committees and Parliament examine and debate it.",
                ],
                ["?", "The President gives assent or refers it back."],
                ["Gazetted", "The law is published and enforceable."],
              ]),
            ),
            q1(
              "ss8a-const-10",
              "standard",
              "Which function belongs mainly to the national government?",
              mcq(
                [
                  "Managing a local market",
                  "Conducting foreign policy",
                  "Building a small village road",
                  "Running a county dispensary",
                ],
                1,
              ),
              "Conducting foreign policy",
              ["Foreign affairs are a national responsibility."],
            ),
            q1(
              "ss8a-const-11",
              "standard",
              "Arrange the law-making process in order: (a) presidential assent, (b) bill introduced, (c) gazetted, (d) committee and readings.",
              text([
                "b, d, a, c",
                "bill introduced, committee and readings, presidential assent, gazetted",
                "introduced, readings, assent, gazetted",
              ]),
              "b, d, a, c",
              ["Recall the sequence from introduction to gazetting."],
            ),
            bq({
              key: "ss8a-const-12",
              difficulty: "standard",
              prompt:
                "Explain two ways the Constitution limits the power of government.",
              answer: text([
                "it declares itself supreme over other laws and separates power among the executive, legislature and judiciary",
                "it protects citizens' rights and allows courts to review government actions",
                "supreme law plus separation of powers and judicial review",
              ]),
              finalAnswer:
                "The Constitution is supreme, separates powers and allows courts to review government actions",
              steps: [
                [
                  "Identify one constitutional limit.",
                  "The Constitution is the supreme law.",
                  "M1",
                ],
                [
                  "Give another limit.",
                  "Separation of powers or judicial review protects citizens.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-const-13",
              "standard",
              "Which is a benefit of devolution to citizens?",
              mcq(
                [
                  "Counties can decide foreign policy",
                  "Local services are delivered closer to the people",
                  "Elections are abolished",
                  "The Constitution is ignored",
                ],
                1,
              ),
              "Local services are delivered closer to the people",
              ["Devolution makes service delivery more local."],
            ),
            bq({
              key: "ss8a-const-14",
              difficulty: "standard",
              prompt:
                "Compare one national government responsibility with one county government responsibility.",
              answer: text([
                "the national government handles defence while the county government handles local markets",
                "national government manages foreign affairs; county manages local roads or services",
                "defence is national, markets are county",
              ]),
              finalAnswer:
                "Defence is national while local markets or roads are county responsibilities",
              steps: [
                [
                  "Give a national responsibility.",
                  "Defence, foreign policy or currency.",
                  "M1",
                ],
                [
                  "Give a county responsibility.",
                  "Local markets, roads or county services.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-const-15",
              "standard",
              "Citizens can participate in governance by:",
              mcq(
                [
                  "Ignoring elections",
                  "Voting, attending public meetings and respecting laws",
                  "Paying no taxes",
                  "Refusing to report crimes",
                ],
                1,
              ),
              "Voting, attending public meetings and respecting laws",
              ["Participation includes voting and public engagement."],
            ),
            bq({
              key: "ss8a-const-16",
              difficulty: "standard",
              prompt:
                "Describe the main steps through which a bill becomes law in Kenya.",
              answer: text([
                "a bill is introduced, debated and read in Parliament, receives presidential assent and is gazetted",
                "introduction, committee review and three readings, assent, gazetting",
                "Parliament debates the bill, the President assents and it is published",
              ]),
              finalAnswer:
                "Introduction, parliamentary debate and readings, presidential assent and gazetting",
              steps: [
                [
                  "Give the parliamentary stage.",
                  "Introduction and three readings.",
                  "M1",
                ],
                [
                  "Give the final stage.",
                  "Presidential assent and gazetting.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-const-17",
              "standard",
              "Amending the Constitution is difficult mainly because it requires:",
              mcq(
                [
                  "Only one person's signature",
                  "Broad support and public participation through Parliament and referendum",
                  "No explanation at all",
                  "Only a market meeting",
                ],
                1,
              ),
              "Broad support and public participation through Parliament and referendum",
              ["Major constitutional changes need wide consent."],
            ),
            q1(
              "ss8a-const-18",
              "standard",
              "Study the election cycle. Which stage is missing after voting?",
              mcq(["New laws", "Results", "Census", "Harvesting"], 1),
              "Results",
              ["After voting, votes are counted and results announced."],
              ring(
                "Kenya's election cycle",
                [
                  ["Voter registration", "Eligible citizens register to vote."],
                  ["Campaigns", "Candidates present their manifestos."],
                  ["Voting", "Citizens cast their ballots."],
                  ["?", "Votes are counted and winners announced."],
                  ["New government", "Leaders take office."],
                ],
                { centre: "Every five years" },
              ),
            ),
            bq({
              key: "ss8a-const-19",
              difficulty: "advanced",
              prompt:
                "A county governor announces that the county will now conduct its own foreign policy. Explain whether this is allowed and why.",
              answer: text([
                "it is not allowed because foreign policy is a national government function reserved by the Constitution",
                "no, counties handle local services while foreign affairs belong to the national government",
                "foreign policy is not a devolved county function",
              ]),
              finalAnswer:
                "It is not allowed because foreign policy is reserved for the national government",
              steps: [
                [
                  "Identify the constitutional issue.",
                  "Foreign policy is a national function.",
                  "M1",
                ],
                [
                  "Give the conclusion.",
                  "The county cannot conduct foreign policy.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-const-20",
              difficulty: "advanced",
              prompt:
                "Evaluate why an independent judiciary is necessary in a democracy.",
              answer: text([
                "it ensures laws are applied fairly, protects citizens' rights and checks abuse by the executive and legislature",
                "courts must decide without political pressure so justice is fair and rights are protected",
                "independence prevents rulers from controlling legal decisions",
              ]),
              finalAnswer:
                "An independent judiciary applies laws fairly and checks abuse of power",
              steps: [
                [
                  "Explain fairness.",
                  "Courts must not favour politicians or the rich.",
                  "M1",
                ],
                [
                  "Explain the check.",
                  "Judiciary limits abuse by other arms.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-const-21",
              "advanced",
              "Which statement best explains why constitutional amendments are strict?",
              mcq(
                [
                  "They are meant to be changed by any leader casually",
                  "They protect the country's basic rules from sudden or unfair changes",
                  "They prevent all laws from being made",
                  "They make elections unnecessary",
                ],
                1,
              ),
              "They protect the country's basic rules from sudden or unfair changes",
              ["Strict amendment protects constitutional stability."],
            ),
            bq({
              key: "ss8a-const-22",
              difficulty: "advanced",
              prompt:
                "A county fails to provide clean water to a town. Suggest two appropriate actions citizens can take.",
              answer: text([
                "petition the county government and attend public participation forums; report the failure to relevant oversight bodies",
                "complain through the governor's office and engage community leaders or county assembly",
                "use public participation and oversight channels to demand accountability",
              ]),
              finalAnswer:
                "Citizens can petition the county and use public participation and oversight channels",
              steps: [
                [
                  "Suggest one action.",
                  "Petition or meet county leaders.",
                  "M1",
                ],
                [
                  "Suggest another.",
                  "Use public participation or oversight bodies.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-const-23",
              difficulty: "advanced",
              prompt:
                "Explain how the three arms of government check each other.",
              answer: text([
                "the executive implements laws, Parliament makes and oversees them, and courts interpret laws and can stop unlawful actions",
                "the legislature passes laws, the executive enforces them and the judiciary reviews their legality",
                "each arm monitors the others through oversight, approval and judicial review",
              ]),
              finalAnswer:
                "The arms check each other through law-making, implementation and judicial review",
              steps: [
                [
                  "Name the roles.",
                  "Executive implements, legislature makes, judiciary interprets.",
                  "M1",
                ],
                [
                  "Explain the check.",
                  "Each arm can limit or review the others.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "citizenship-rights-and-national-values",
          title: "Citizenship, rights and national values",
          summary:
            "Explain what makes a citizen, the duties that accompany rights and Kenya's national values.",
          lesson: {
            objectives: [
              "Distinguish citizens from residents and visitors",
              "Describe citizens' rights and responsibilities",
              "Explain patriotism and key national values",
            ],
            explanation: [
              "A citizen is a person who legally belongs to a country and enjoys its rights and duties. A resident may live in Kenya but remains a citizen of another country, while a visitor stays only for a short time.",
              "Citizens have rights such as education, protection under the law and participation in elections. Rights are matched with duties, including obeying laws, paying taxes, defending the country when called upon, respecting national symbols and protecting public property.",
              "National values guide how citizens treat one another and build the nation. Important values include patriotism, honesty, integrity, discipline, cooperation, respect for others and hard work. These values reduce conflict and support development.",
              "Good citizenship is not passive. Citizens should vote responsibly, keep the environment clean, report corruption, support community projects and help weaker members of society. When citizens practise their duties, national institutions work better.",
            ],
            keyFacts: [
              {
                title: "Citizen",
                statement:
                  "A person who legally belongs to a country and enjoys its rights and duties.",
              },
              {
                title: "Rights and duties",
                statement:
                  "Rights are matched with responsibilities such as obeying laws and paying taxes.",
              },
              {
                title: "National values",
                statement:
                  "Patriotism, honesty, integrity, discipline, cooperation and hard work.",
              },
              {
                title: "Good citizenship",
                statement:
                  "Responsible participation in voting, community life and national development.",
              },
            ],
            workedExample: {
              problem:
                "Amina is born in Nairobi to Kenyan parents and lives there all her life. A visitor from Uganda stays for two weeks. Who is the citizen?",
              steps: [
                "A citizen legally belongs to Kenya.",
                "Amina belongs to Kenya; the visitor only stays temporarily.",
              ],
              answer: "Amina is the citizen",
            },
            commonMistakes: [
              "Thinking anyone born in Kenya is automatically a citizen without checking legal status",
              "Believing rights come without duties",
              "Confusing patriotism with blind obedience to leaders",
            ],
            realLifeLink:
              "During national events Kenyans sing the anthem, display the flag and volunteer for community work, showing citizenship in action.",
            diagrams: [nationalValuesFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Citizen",
              statement:
                "A person who legally belongs to a country and enjoys its rights and duties.",
            },
            {
              kind: "principle",
              title: "Rights and duties",
              statement:
                "Every right carries responsibilities toward others and the state.",
            },
            {
              kind: "principle",
              title: "National values",
              statement:
                "Shared values such as patriotism and integrity strengthen the nation.",
            },
          ],
          questions: [
            q1(
              "ss8a-citizen-01",
              "foundation",
              "A citizen is:",
              mcq(
                [
                  "Anyone visiting Kenya",
                  "A person who legally belongs to a country and enjoys its rights and duties",
                  "Only a government employee",
                  "Only someone born in Nairobi",
                ],
                1,
              ),
              "A person who legally belongs to a country and enjoys its rights and duties",
              ["Recall the definition of citizenship."],
            ),
            q1(
              "ss8a-citizen-02",
              "foundation",
              "Which person is most likely a citizen of Kenya?",
              mcq(
                [
                  "A tourist on holiday",
                  "A Kenyan who votes and pays taxes",
                  "A foreign trader passing through",
                  "A student on exchange",
                ],
                1,
              ),
              "A Kenyan who votes and pays taxes",
              ["Citizens exercise rights and perform duties."],
            ),
            q1(
              "ss8a-citizen-03",
              "foundation",
              "The Kenyan flag represents:",
              mcq(
                [
                  "Only one political party",
                  "The nation, peace and unity of Kenyans",
                  "A foreign country",
                  "A school uniform",
                ],
                1,
              ),
              "The nation, peace and unity of Kenyans",
              ["National symbols represent the country and its people."],
            ),
            q1(
              "ss8a-citizen-04",
              "foundation",
              "The national anthem is important because it:",
              mcq(
                [
                  "Is sung only at weddings",
                  "Unites Kenyans and expresses loyalty to the nation",
                  "Replaces the Constitution",
                  "Is used to advertise goods",
                ],
                1,
              ),
              "Unites Kenyans and expresses loyalty to the nation",
              ["The anthem expresses national unity and patriotism."],
            ),
            q1(
              "ss8a-citizen-05",
              "foundation",
              "Which is a duty of a Kenyan citizen?",
              mcq(
                [
                  "Paying taxes and obeying the law",
                  "Avoiding all elections",
                  "Damaging public property",
                  "Refusing to help neighbours",
                ],
                0,
              ),
              "Paying taxes and obeying the law",
              ["Citizens must obey laws and contribute through taxes."],
            ),
            q1(
              "ss8a-citizen-06",
              "foundation",
              "Taxes paid by citizens are mainly used to:",
              mcq(
                [
                  "Buy personal cars for leaders only",
                  "Fund public services such as schools, hospitals and roads",
                  "Hide money abroad",
                  "Reward only one family",
                ],
                1,
              ),
              "Fund public services such as schools, hospitals and roads",
              ["Taxes support national and county services."],
            ),
            q1(
              "ss8a-citizen-07",
              "foundation",
              "A responsible voter should:",
              mcq(
                [
                  "Vote for whoever gives money",
                  "Learn about candidates and choose based on merit",
                  "Sell their vote repeatedly",
                  "Skip voting because it does not matter",
                ],
                1,
              ),
              "Learn about candidates and choose based on merit",
              ["Responsible voting protects democracy."],
            ),
            q1(
              "ss8a-citizen-08",
              "foundation",
              "Patriotism means:",
              mcq(
                [
                  "Hating all foreigners",
                  "Loving and working for the good of one's country",
                  "Never questioning the government",
                  "Moving abroad permanently",
                ],
                1,
              ),
              "Loving and working for the good of one's country",
              ["Patriotism is positive love for the nation."],
            ),
            q1(
              "ss8a-citizen-09",
              "foundation",
              "Which is a national value in Kenya?",
              mcq(
                [
                  "Corruption",
                  "Integrity and honesty",
                  "Dishonesty",
                  "Discrimination",
                ],
                1,
              ),
              "Integrity and honesty",
              ["Integrity and honesty are national values."],
            ),
            q1(
              "ss8a-citizen-10",
              "standard",
              "The main difference between a right and a duty is:",
              mcq(
                [
                  "Rights are things you may do or have; duties are things you must do",
                  "Rights and duties are the same",
                  "Duties are optional",
                  "Rights are only for leaders",
                ],
                0,
              ),
              "Rights are things you may do or have; duties are things you must do",
              ["Rights entitle; duties require action."],
            ),
            q1(
              "ss8a-citizen-11",
              "standard",
              "Which pair correctly matches a right with a related duty?",
              mcq(
                [
                  "Right to education - duty to damage school property",
                  "Right to vote - duty to respect election results",
                  "Right to property - duty to steal",
                  "Right to health - duty to pollute water",
                ],
                1,
              ),
              "Right to vote - duty to respect election results",
              ["Rights and duties must support each other."],
            ),
            bq({
              key: "ss8a-citizen-12",
              difficulty: "standard",
              prompt:
                "State two responsibilities a citizen has at home or school.",
              answer: text([
                "obey parents and teachers; do assigned work and keep the environment clean",
                "respect elders, complete homework and help with household duties",
                "any two: obeying authority, doing homework, keeping clean",
              ]),
              finalAnswer: "e.g. obeying parents/teachers and doing homework",
              steps: [
                [
                  "Give one responsibility.",
                  "Obeying parents or teachers.",
                  "B1",
                ],
                [
                  "Give another.",
                  "Doing homework or keeping the environment clean.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-citizen-13",
              "standard",
              "Why should citizens obey traffic rules?",
              mcq(
                [
                  "To make roads more dangerous",
                  "To protect lives and keep public order",
                  "To help drivers break the law",
                  "Traffic rules have no purpose",
                ],
                1,
              ),
              "To protect lives and keep public order",
              ["Rules protect safety and order."],
            ),
            q1(
              "ss8a-citizen-14",
              "standard",
              "Which action shows good citizenship in a community?",
              mcq(
                [
                  "Dumping waste in the river",
                  "Volunteering to clean a public park",
                  "Cheating at elections",
                  "Stealing public funds",
                ],
                1,
              ),
              "Volunteering to clean a public park",
              ["Community service is good citizenship."],
            ),
            q1(
              "ss8a-citizen-15",
              "standard",
              "A citizen should vote responsibly because:",
              mcq(
                [
                  "Voting is compulsory but meaningless",
                  "Leaders chosen by citizens shape laws and services",
                  "Only the rich may vote",
                  "Voting is done only once in a lifetime",
                ],
                1,
              ),
              "Leaders chosen by citizens shape laws and services",
              ["Elected leaders make decisions affecting everyone."],
            ),
            bq({
              key: "ss8a-citizen-16",
              difficulty: "standard",
              prompt:
                "Explain two ways citizens can show patriotism without harming others.",
              answer: text([
                "obeying laws, paying taxes, voting responsibly and participating in community development",
                "respecting national symbols, working hard and helping build public services",
                "lawful conduct, tax payment, voting and community work",
              ]),
              finalAnswer:
                "Patriotism can be shown through lawful duties, voting and community service",
              steps: [
                [
                  "Give one patriotic action.",
                  "Obeying laws or paying taxes.",
                  "M1",
                ],
                ["Give another.", "Voting or community service.", "A1"],
              ],
            }),
            q1(
              "ss8a-citizen-17",
              "standard",
              "Which national value helps reduce corruption?",
              mcq(
                ["Selfishness", "Integrity and honesty", "Greed", "Dishonesty"],
                1,
              ),
              "Integrity and honesty",
              ["Honesty discourages corruption."],
            ),
            q1(
              "ss8a-citizen-18",
              "standard",
              "Respecting national symbols means:",
              mcq(
                [
                  "Using them only for jokes",
                  "Treating the flag and anthem with dignity",
                  "Burning the flag publicly",
                  "Ignoring them completely",
                ],
                1,
              ),
              "Treating the flag and anthem with dignity",
              ["National symbols deserve respect."],
            ),
            bq({
              key: "ss8a-citizen-19",
              difficulty: "advanced",
              prompt:
                "Evaluate the difference between patriotism and blind loyalty to leaders.",
              answer: text([
                "patriotism means loving and improving the country while blind loyalty means obeying leaders even when they break laws or harm citizens",
                "a patriot supports the nation's values and may criticise bad leadership; blind loyalty never questions leaders",
                "patriotism is constructive love for country; blind loyalty ignores wrongdoing",
              ]),
              finalAnswer:
                "Patriotism supports the nation's good and may question leaders; blind loyalty obeys without question",
              steps: [
                [
                  "Define patriotism.",
                  "Love and work for the country's good.",
                  "M1",
                ],
                [
                  "Contrast blind loyalty.",
                  "Obeying leaders even when wrong.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-citizen-20",
              difficulty: "advanced",
              prompt:
                "Explain why an individual's desire may need to be limited by the common good.",
              answer: text([
                "when everyone pursues private gain without rules, public resources and safety are harmed; limits protect shared interests",
                "the common good balances individual freedom so that all citizens can enjoy rights and services",
                "personal desires must be checked to prevent harm to others and society",
              ]),
              finalAnswer:
                "Individual desires are limited so that rights, safety and public resources are protected for all",
              steps: [
                [
                  "Give a reason for limits.",
                  "Unlimited private action can harm others.",
                  "M1",
                ],
                [
                  "Link to common good.",
                  "Limits protect shared benefits and rights.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-citizen-21",
              difficulty: "advanced",
              prompt:
                "Design a simple school campaign to promote one national value.",
              answer: text([
                "choose honesty, hold talks, create posters, organise peer education and reward honest behaviour",
                "select integrity, teach examples, run clean-up or honesty drives and involve teachers and students",
                "name the value, plan activities and involve the whole school",
              ]),
              finalAnswer:
                "A campaign should name the value, educate students and organise practical activities",
              steps: [
                ["Choose a value.", "For example honesty or integrity.", "M1"],
                [
                  "Describe activities.",
                  "Talks, posters, peer education or practical action.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-citizen-22",
              difficulty: "advanced",
              prompt:
                "Assess two consequences of citizens ignoring their duties.",
              answer: text([
                "tax avoidance reduces funds for services while lawlessness increases crime and weakens public trust",
                "poor services result when taxes are not paid and public order falls when laws are ignored",
                "less money for schools/roads and more conflict or corruption",
              ]),
              finalAnswer: "Ignoring duties weakens services and public order",
              steps: [
                [
                  "Give one consequence.",
                  "Less revenue for public services.",
                  "M1",
                ],
                [
                  "Give another.",
                  "Weaker law and order or public trust.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-citizen-23",
              difficulty: "advanced",
              prompt:
                "Explain why respecting national symbols matters to a multi-ethnic country like Kenya.",
              answer: text([
                "shared symbols remind people of common identity beyond tribe or region, helping build unity and patriotism",
                "the flag and anthem represent all Kenyans, so respect for them strengthens national cohesion",
                "common symbols reduce divisions and promote a shared Kenyan identity",
              ]),
              finalAnswer:
                "Respect for national symbols strengthens unity across Kenya's diverse communities",
              steps: [
                [
                  "Link symbols to identity.",
                  "They represent all Kenyans.",
                  "M1",
                ],
                [
                  "Explain unity.",
                  "Respect reduces ethnic or regional division.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "human-rights-peace-and-safety",
      title: "Human Rights, Peace and Safety",
      description:
        "Explore human rights and responsibilities, peaceful conflict resolution and disaster safety.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "human-rights-and-responsibilities",
          title: "Human rights and responsibilities",
          summary:
            "Define human rights, identify major categories and explain how rights are protected.",
          lesson: {
            objectives: [
              "Define human rights and their main features",
              "Identify categories and examples of rights",
              "Explain the link between rights and responsibilities",
            ],
            explanation: [
              "Human rights are the basic freedoms and entitlements every person has simply because they are human. They are universal, meaning they apply to all people regardless of nationality, age, sex, religion or status. They are also inherent, meaning they cannot be taken away by another person.",
              "Rights include civil and political rights such as free speech, voting and a fair trial; economic rights such as work and property; social rights such as education, health and housing; and cultural rights such as language and religion. The Universal Declaration of Human Rights and Kenya's Constitution protect these rights.",
              "Rights are not unlimited. People must respect the rights of others and obey just laws. For example, freedom of speech does not include spreading false rumours that harm others, and the right to property does not allow theft.",
              "Rights are protected by law and institutions. Kenya's courts can hear human rights cases, commissions investigate violations and citizens can report abuse to the police, teachers, chiefs or relevant authorities. A rights-respecting society balances freedom with responsibility.",
            ],
            keyFacts: [
              {
                title: "Human rights",
                statement:
                  "Basic freedoms and entitlements every person has by being human.",
              },
              {
                title: "Universal",
                statement: "Rights apply to all people without discrimination.",
              },
              {
                title: "Categories",
                statement:
                  "Civil, political, economic, social and cultural rights.",
              },
              {
                title: "Protection",
                statement: "Laws, courts and commissions protect rights.",
              },
            ],
            workedExample: {
              problem:
                "A student is denied education because of disability. Which right is violated?",
              steps: [
                "Education is a social right.",
                "Denial because of disability is discrimination and violates that right.",
              ],
              answer: "The right to education",
            },
            commonMistakes: [
              "Thinking rights mean doing whatever you want",
              "Believing rights apply only to adults or citizens",
              "Ignoring that rights must be balanced with responsibilities",
            ],
            realLifeLink:
              "Kenya's courts and commissions handle cases where workers are underpaid, children are abused or people are discriminated against.",
            diagrams: [rightsTable, rightsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Human rights",
              statement:
                "Basic freedoms and entitlements held by every person.",
            },
            {
              kind: "principle",
              title: "Universality",
              statement: "Rights belong to all people without discrimination.",
            },
            {
              kind: "principle",
              title: "Balance",
              statement:
                "Rights are exercised responsibly and limited only by justified law.",
            },
          ],
          questions: [
            q1(
              "ss8a-rights-01",
              "foundation",
              "Human rights are:",
              mcq(
                [
                  "Rewards given only to leaders",
                  "Basic freedoms and entitlements every person has",
                  "Privileges for rich people",
                  "Rules made by schools",
                ],
                1,
              ),
              "Basic freedoms and entitlements every person has",
              ["Human rights belong to every person."],
            ),
            q1(
              "ss8a-rights-02",
              "foundation",
              "Human rights are universal, meaning they:",
              mcq(
                [
                  "Apply only to Kenyans",
                  "Apply to all people regardless of status",
                  "Apply only to adults",
                  "Apply only in cities",
                ],
                1,
              ),
              "Apply to all people regardless of status",
              ["Universality means no one is excluded."],
            ),
            q1(
              "ss8a-rights-03",
              "foundation",
              "Which is an example of a human right?",
              mcq(
                [
                  "Freedom of speech",
                  "Owning a private jet",
                  "Getting a salary without working",
                  "Living without any rules",
                ],
                0,
              ),
              "Freedom of speech",
              ["Freedom of speech is a basic right."],
            ),
            q1(
              "ss8a-rights-04",
              "foundation",
              "Which is NOT a human right?",
              mcq(
                [
                  "Right to education",
                  "Right to vote",
                  "Right to own a personal car",
                  "Right to health care",
                ],
                2,
              ),
              "Right to own a personal car",
              ["Owning a car is a desire, not a basic right."],
            ),
            q1(
              "ss8a-rights-05",
              "foundation",
              "Every right should be matched with:",
              mcq(
                ["A punishment", "A responsibility", "A reward", "A secret"],
                1,
              ),
              "A responsibility",
              ["Rights and responsibilities balance each other."],
            ),
            q1(
              "ss8a-rights-06",
              "foundation",
              "A child's right to education means:",
              mcq(
                [
                  "Children may refuse all lessons",
                  "Children should have access to safe learning opportunities",
                  "Only boys may attend school",
                  "Education is optional for everyone",
                ],
                1,
              ),
              "Children should have access to safe learning opportunities",
              ["Education is a basic social right."],
            ),
            q1(
              "ss8a-rights-07",
              "foundation",
              "The Universal Declaration of Human Rights is important because it:",
              mcq(
                [
                  "Lists only Kenyan laws",
                  "Sets out basic rights for all people worldwide",
                  "Applies only to one country",
                  "Replaces all national constitutions",
                ],
                1,
              ),
              "Sets out basic rights for all people worldwide",
              ["It is a global human rights framework."],
            ),
            q1(
              "ss8a-rights-08",
              "foundation",
              "The Kenya National Commission on Human Rights mainly:",
              mcq(
                [
                  "Runs schools",
                  "Investigates and addresses human rights violations",
                  "Sells national symbols",
                  "Conducts elections only",
                ],
                1,
              ),
              "Investigates and addresses human rights violations",
              ["It protects and promotes human rights."],
            ),
            q1(
              "ss8a-rights-09",
              "foundation",
              "Study the table. Which category includes the right to vote?",
              mcq(["Economic", "Social", "Civil and political", "Cultural"], 2),
              "Civil and political",
              ["Voting is a civil and political right."],
              rightsTable,
            ),
            q1(
              "ss8a-rights-10",
              "standard",
              "Which pair correctly classifies rights?",
              mcq(
                [
                  "Education - civil and political",
                  "Health care - social",
                  "Voting - economic",
                  "Language - political only",
                ],
                1,
              ),
              "Health care - social",
              ["Health and education are social rights."],
            ),
            q1(
              "ss8a-rights-11",
              "standard",
              "The main difference between a right and a privilege is that a right:",
              mcq(
                [
                  "Is earned only by the rich",
                  "Belongs to everyone and cannot be taken away arbitrarily",
                  "Depends on popularity",
                  "Is optional for all people",
                ],
                1,
              ),
              "Belongs to everyone and cannot be taken away arbitrarily",
              ["Rights are universal; privileges may be limited."],
            ),
            bq({
              key: "ss8a-rights-12",
              difficulty: "standard",
              prompt:
                "Explain why human rights must be balanced with responsibilities.",
              answer: text([
                "if everyone exercised rights without responsibilities, others' rights would be harmed; balance protects everyone",
                "responsibilities prevent abuse of rights such as free speech or property",
                "rights need limits so that freedom does not become harm to others",
              ]),
              finalAnswer:
                "Balance prevents abuse of rights and protects everyone's freedoms",
              steps: [
                [
                  "State the risk of unlimited rights.",
                  "One person's freedom could harm another's rights.",
                  "M1",
                ],
                [
                  "Explain the balance.",
                  "Responsibilities and justified limits protect all rights.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-rights-13",
              "standard",
              "A school denies a girl education while admitting boys. This violates her right to:",
              mcq(
                ["Work", "Education and equality", "Property", "Voting only"],
                1,
              ),
              "Education and equality",
              [
                "Discrimination in education violates social and equality rights.",
              ],
            ),
            q1(
              "ss8a-rights-14",
              "standard",
              "Which institution can help a citizen whose right to fair treatment is violated?",
              mcq(
                [
                  "Only a shopkeeper",
                  "Courts, commissions and relevant authorities",
                  "Only friends",
                  "Nobody",
                ],
                1,
              ),
              "Courts, commissions and relevant authorities",
              ["Legal and oversight bodies protect rights."],
            ),
            q1(
              "ss8a-rights-15",
              "standard",
              "A child's right to protection includes:",
              mcq(
                [
                  "Protection from abuse, neglect and harmful work",
                  "Permission to break all rules",
                  "Freedom from all responsibilities",
                  "The right to drive",
                ],
                0,
              ),
              "Protection from abuse, neglect and harmful work",
              ["Children need safety and care."],
            ),
            bq({
              key: "ss8a-rights-16",
              difficulty: "standard",
              prompt:
                "Give one right and one responsibility that go together in school.",
              answer: text([
                "right to education and responsibility to attend and respect learning",
                "right to be heard and responsibility to listen to others",
                "any valid pair such as education/attendance or expression/respectful speech",
              ]),
              finalAnswer:
                "e.g. the right to education matched with the responsibility to attend and respect learning",
              steps: [
                [
                  "Name a right.",
                  "Education, expression or participation.",
                  "M1",
                ],
                [
                  "Name its responsibility.",
                  "Attendance, respect or respectful use.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-rights-17",
              "standard",
              "Human rights require equality, so they should apply to:",
              mcq(
                [
                  "Only the majority",
                  "All people including minority groups",
                  "Only adults",
                  "Only rich people",
                ],
                1,
              ),
              "All people including minority groups",
              ["Rights are universal and non-discriminatory."],
            ),
            q1(
              "ss8a-rights-18",
              "standard",
              "Freedom of expression does NOT protect:",
              mcq(
                [
                  "Expressing an opinion respectfully",
                  "Spreading false rumours that harm others",
                  "Writing a song",
                  "Joining a debate",
                ],
                1,
              ),
              "Spreading false rumours that harm others",
              ["Rights are limited where they harm others."],
            ),
            bq({
              key: "ss8a-rights-19",
              difficulty: "advanced",
              prompt: "Evaluate whether freedom of speech can ever be limited.",
              answer: text([
                "yes, when speech incites violence, spreads hate or seriously harms others, because rights must be balanced with public safety",
                "freedom of speech is limited by justified laws protecting public order and others' rights",
                "limits are acceptable if necessary and proportionate",
              ]),
              finalAnswer:
                "Freedom of speech can be limited when necessary to protect public safety and others' rights",
              steps: [
                [
                  "Give the general rule.",
                  "Speech is protected but not absolute.",
                  "M1",
                ],
                [
                  "Give a justified limit.",
                  "Hate speech or incitement to violence.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-rights-20",
              difficulty: "advanced",
              prompt:
                "Explain what remedies are available when a human right is violated.",
              answer: text([
                "victims can report to police or commissions, seek court intervention and receive protection or compensation where appropriate",
                "remedies include reporting, investigation, legal action and support for the victim",
                "report to authorities, use courts/commissions and seek redress",
              ]),
              finalAnswer:
                "Victims can report violations, seek investigation and use courts or commissions for redress",
              steps: [
                [
                  "Name reporting channels.",
                  "Police, commissions or authorities.",
                  "M1",
                ],
                ["Name legal remedy.", "Court action or compensation.", "A1"],
              ],
            }),
            q1(
              "ss8a-rights-21",
              "advanced",
              "Which statement best compares the UDHR and Kenya's Constitution?",
              mcq(
                [
                  "They protect different rights for different people",
                  "Both protect basic rights, with the Constitution applying specifically in Kenya",
                  "The UDHR replaces the Constitution",
                  "Neither protects rights",
                ],
                1,
              ),
              "Both protect basic rights, with the Constitution applying specifically in Kenya",
              ["Kenya's Constitution gives effect to human rights locally."],
            ),
            bq({
              key: "ss8a-rights-22",
              difficulty: "advanced",
              prompt:
                "A worker is forced to work long hours without pay. Identify the right violated and suggest a remedy.",
              answer: text([
                "the right to fair labour and protection from exploitation is violated; report to labour authorities or a commission and seek legal redress",
                "fair treatment at work is violated; complain to labour office or courts",
                "right to fair work plus reporting and legal remedy",
              ]),
              finalAnswer:
                "Fair labour rights are violated; the worker can report to authorities and seek legal redress",
              steps: [
                [
                  "Identify the right.",
                  "Fair work and protection from exploitation.",
                  "M1",
                ],
                [
                  "Suggest remedy.",
                  "Report to labour authorities or courts.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-rights-23",
              difficulty: "advanced",
              prompt:
                "Propose two activities a school human rights club could organise to promote rights awareness.",
              answer: text([
                "debates on rights and responsibilities plus peer education and poster campaigns",
                "role-play scenarios, human rights quizzes and community outreach",
                "education activities such as talks, dramas and campaigns",
              ]),
              finalAnswer:
                "Debates, role-plays, peer education and campaigns can promote rights awareness",
              steps: [
                ["Suggest one activity.", "Debate, drama or quiz.", "M1"],
                [
                  "Suggest another.",
                  "Peer education or community outreach.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "peace-conflict-resolution-and-disaster-safety",
          title: "Peace, conflict resolution and disaster safety",
          summary:
            "Explain peaceful ways to resolve conflicts and prepare for natural and man-made disasters.",
          lesson: {
            objectives: [
              "Identify causes and types of conflict",
              "Describe peaceful conflict resolution methods",
              "Explain disaster preparedness and response",
            ],
            explanation: [
              "Conflict is a disagreement or struggle between people or groups. It may be caused by scarce resources, misunderstandings, competition, ethnic differences, land disputes or unequal treatment. Conflict is not always violent, but unresolved conflict can become dangerous.",
              "Peaceful resolution involves identifying the cause, listening to each side, negotiating for common ground, using a mediator when needed and reconciling afterwards. Win-win solutions are better than revenge because they protect relationships and prevent future conflict.",
              "A disaster is a sudden event that causes serious harm or disruption. Natural disasters include floods, drought, landslides and earthquakes; man-made disasters include fires, accidents, pollution and conflicts. Health emergencies such as disease outbreaks also require response.",
              "Preparedness saves lives. Families and communities should know hazards, agree escape routes, keep water, food, first-aid supplies and a torch ready, and follow warnings from leaders. During a disaster, people should move to safe places, help the vulnerable and share information. After recovery, communities should review lessons and rebuild stronger.",
            ],
            keyFacts: [
              {
                title: "Conflict",
                statement:
                  "A disagreement or struggle that may become violent if unresolved.",
              },
              {
                title: "Peaceful resolution",
                statement:
                  "Talk, negotiate, mediate and reconcile instead of fighting.",
              },
              {
                title: "Disaster",
                statement: "A sudden event causing serious harm or disruption.",
              },
              {
                title: "Preparedness",
                statement:
                  "Planning, kits, warnings and practice reduce disaster harm.",
              },
            ],
            workedExample: {
              problem:
                "Two neighbours argue over a boundary. Suggest a peaceful way to resolve it.",
              steps: [
                "Let each explain their view and identify the facts.",
                "Use a mediator or local authority to agree a fair boundary.",
              ],
              answer: "Mediation and a fair agreed boundary",
            },
            commonMistakes: [
              "Thinking revenge is the only answer to conflict",
              "Ignoring early signs of conflict until violence occurs",
              "Waiting for a disaster before preparing",
            ],
            realLifeLink:
              "Kenya Red Cross and county disaster committees train communities to respond to floods and droughts in vulnerable areas.",
            diagrams: [peaceFlow, disasterFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Conflict",
              statement:
                "A disagreement or struggle between individuals or groups.",
            },
            {
              kind: "principle",
              title: "Peaceful resolution",
              statement:
                "Dialogue, negotiation, mediation and reconciliation resolve conflict without violence.",
            },
            {
              kind: "principle",
              title: "Disaster preparedness",
              statement:
                "Planning and practice reduce loss of life and speed recovery.",
            },
          ],
          questions: [
            q1(
              "ss8a-peace-01",
              "foundation",
              "Conflict is:",
              mcq(
                [
                  "Always a physical fight",
                  "A disagreement or struggle between people or groups",
                  "A type of celebration",
                  "A government office",
                ],
                1,
              ),
              "A disagreement or struggle between people or groups",
              ["Conflict can exist without violence."],
            ),
            q1(
              "ss8a-peace-02",
              "foundation",
              "Which is a common cause of conflict?",
              mcq(
                [
                  "Sharing resources fairly",
                  "Competition over scarce resources or land",
                  "Apologising sincerely",
                  "Listening carefully",
                ],
                1,
              ),
              "Competition over scarce resources or land",
              ["Scarcity and competition often cause conflict."],
            ),
            q1(
              "ss8a-peace-03",
              "foundation",
              "Peaceful conflict resolution means:",
              mcq(
                [
                  "Solving disagreements without violence",
                  "Using weapons to win",
                  "Ignoring the problem forever",
                  "Punishing everyone equally",
                ],
                0,
              ),
              "Solving disagreements without violence",
              ["Peaceful resolution avoids violence."],
            ),
            q1(
              "ss8a-peace-04",
              "foundation",
              "Negotiation in conflict resolution is:",
              mcq(
                [
                  "Talking to find a possible solution",
                  "Refusing to speak",
                  "Threatening others",
                  "Leaving the country",
                ],
                0,
              ),
              "Talking to find a possible solution",
              ["Negotiation seeks agreement through discussion."],
            ),
            q1(
              "ss8a-peace-05",
              "foundation",
              "A mediator is:",
              mcq(
                [
                  "Someone who takes sides",
                  "A neutral person who helps both sides agree",
                  "A police officer only",
                  "The strongest fighter",
                ],
                1,
              ),
              "A neutral person who helps both sides agree",
              ["A mediator is neutral and facilitates agreement."],
            ),
            q1(
              "ss8a-peace-06",
              "foundation",
              "Reconciliation after conflict means:",
              mcq(
                [
                  "Forgetting who was right",
                  "Repairing the relationship and preventing future conflict",
                  "Starting another fight",
                  "Punishing the whole community",
                ],
                1,
              ),
              "Repairing the relationship and preventing future conflict",
              ["Reconciliation restores peace and trust."],
            ),
            q1(
              "ss8a-peace-07",
              "foundation",
              "A disaster is:",
              mcq(
                [
                  "A small everyday problem",
                  "A sudden event causing serious harm or disruption",
                  "A type of market",
                  "A school subject",
                ],
                1,
              ),
              "A sudden event causing serious harm or disruption",
              ["Disasters cause serious disruption."],
            ),
            q1(
              "ss8a-peace-08",
              "foundation",
              "Which is a natural disaster?",
              mcq(
                [
                  "A factory fire",
                  "A flood",
                  "A road accident",
                  "An oil spill",
                ],
                1,
              ),
              "A flood",
              ["Floods are natural hazards."],
            ),
            q1(
              "ss8a-peace-09",
              "foundation",
              "A good disaster kit should include:",
              mcq(
                [
                  "Only sweets",
                  "Water, food, first-aid supplies and a torch",
                  "Only a television",
                  "Nothing useful",
                ],
                1,
              ),
              "Water, food, first-aid supplies and a torch",
              ["Kits provide essentials during emergencies."],
            ),
            q1(
              "ss8a-peace-10",
              "standard",
              "Which pair correctly classifies disasters?",
              mcq(
                [
                  "Flood - man-made; fire - natural",
                  "Flood - natural; factory fire - man-made",
                  "Drought - man-made; earthquake - natural",
                  "Accident - natural; landslide - man-made",
                ],
                1,
              ),
              "Flood - natural; factory fire - man-made",
              [
                "Natural events come from nature; man-made ones from human activity.",
              ],
            ),
            q1(
              "ss8a-peace-11",
              "standard",
              "Study the resolution steps. What should come after talking?",
              mcq(["Fight", "Negotiate", "Ignore", "Escape"], 1),
              "Negotiate",
              ["After talking, sides negotiate for solutions."],
              flow("Steps for peaceful conflict resolution", [
                ["Identify", "Understand the cause and facts."],
                ["Talk", "Let each side explain its view."],
                ["?", "Find common ground and possible solutions."],
                ["Reconcile", "Repair the relationship."],
              ]),
            ),
            q1(
              "ss8a-peace-12",
              "standard",
              "Why is it better to talk before fighting?",
              mcq(
                [
                  "Fighting is cheaper",
                  "Talking can solve the problem without harm or lasting damage",
                  "Talking always makes conflict worse",
                  "Fighting is required by law",
                ],
                1,
              ),
              "Talking can solve the problem without harm or lasting damage",
              ["Dialogue prevents violence and preserves relationships."],
            ),
            q1(
              "ss8a-peace-13",
              "standard",
              "In conflict resolution, the role of each side should be to:",
              mcq(
                [
                  "Win at all costs",
                  "Explain views honestly and seek a fair solution",
                  "Hide the truth",
                  "Refuse compromise",
                ],
                1,
              ),
              "Explain views honestly and seek a fair solution",
              ["Honest participation supports fair resolution."],
            ),
            q1(
              "ss8a-peace-14",
              "standard",
              "A win-win solution in conflict means:",
              mcq(
                [
                  "One side loses everything",
                  "Both sides gain something acceptable",
                  "Both sides fight forever",
                  "The strongest wins",
                ],
                1,
              ),
              "Both sides gain something acceptable",
              ["Win-win protects relationships and future peace."],
            ),
            bq({
              key: "ss8a-peace-15",
              difficulty: "standard",
              prompt:
                "Describe two steps a family should take to prepare for a flood.",
              answer: text([
                "agree escape routes and keep a kit with water, food, first aid and important documents",
                "know flood warnings, move valuables to higher ground and practise evacuation",
                "plan escape, prepare supplies and monitor warnings",
              ]),
              finalAnswer:
                "Families should plan escape routes and keep emergency supplies ready",
              steps: [
                [
                  "Give planning step.",
                  "Agree routes and safe meeting points.",
                  "M1",
                ],
                [
                  "Give supply step.",
                  "Keep water, food, first aid and documents.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-peace-16",
              "standard",
              "During a disaster, the first priority should be:",
              mcq(
                [
                  "Saving property",
                  "Protecting and saving lives",
                  "Watching television",
                  "Arguing about causes",
                ],
                1,
              ),
              "Protecting and saving lives",
              ["Life safety comes first in emergencies."],
            ),
            bq({
              key: "ss8a-peace-17",
              difficulty: "standard",
              prompt:
                "Explain how a student can help resolve a quarrel between friends.",
              answer: text([
                "listen to both sides, encourage honest talk and help them find a fair compromise",
                "stay calm, avoid taking sides and suggest talking or mediation",
                "facilitate dialogue and help reconcile the friends",
              ]),
              finalAnswer:
                "The student can listen, encourage honest talk and help friends compromise",
              steps: [
                [
                  "Give a facilitation action.",
                  "Listen and avoid taking sides.",
                  "M1",
                ],
                [
                  "Give a resolution action.",
                  "Encourage talk, mediation or compromise.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-peace-18",
              "standard",
              "A community disaster committee is useful because it:",
              mcq(
                [
                  "Only watches television",
                  "Coordinates warnings, rescue, relief and recovery",
                  "Causes disasters",
                  "Hides information",
                ],
                1,
              ),
              "Coordinates warnings, rescue, relief and recovery",
              ["Committees organise disaster response."],
            ),
            q1(
              "ss8a-peace-19",
              "standard",
              "After a disaster, recovery includes:",
              mcq(
                [
                  "Leaving everyone without help",
                  "Providing shelter, food, medical care and restoring services",
                  "Ignoring damage forever",
                  "Blaming victims only",
                ],
                1,
              ),
              "Providing shelter, food, medical care and restoring services",
              ["Recovery restores lives and services."],
            ),
            bq({
              key: "ss8a-peace-20",
              difficulty: "advanced",
              prompt: "Evaluate revenge as a response to conflict.",
              answer: text([
                "revenge usually deepens conflict because it creates new victims and cycles of violence; peaceful resolution is better",
                "revenge may satisfy anger temporarily but damages relationships and escalates harm",
                "revenge is not a solution because it continues the cycle of conflict",
              ]),
              finalAnswer:
                "Revenge deepens conflict and cycles of violence; peaceful resolution is better",
              steps: [
                [
                  "Identify the problem with revenge.",
                  "It harms others and escalates conflict.",
                  "M1",
                ],
                [
                  "Give the better option.",
                  "Peaceful dialogue or mediation.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-peace-21",
              difficulty: "advanced",
              prompt: "Design a simple school earthquake preparedness plan.",
              answer: text([
                "identify safe spots, practise drills, keep a kit and assign teachers or prefects to guide students",
                "teach drop-cover-hold, mark exits, store supplies and review after each drill",
                "plan drills, safe locations, supplies and roles",
              ]),
              finalAnswer:
                "The plan should include drills, safe locations, supplies and assigned roles",
              steps: [
                [
                  "Describe training.",
                  "Teach safety actions and practise drills.",
                  "M1",
                ],
                [
                  "Describe resources.",
                  "Keep supplies and assign roles.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-peace-22",
              difficulty: "advanced",
              prompt:
                "Analyse why some conflicts keep recurring in a community and suggest prevention.",
              answer: text([
                "recurrence happens when causes like unfair resource sharing remain unresolved; prevention includes dialogue, fair rules and development",
                "unaddressed causes and weak reconciliation allow conflict to return; prevention needs fairness and communication",
                "solve root causes and build trust to prevent recurrence",
              ]),
              finalAnswer:
                "Recurring conflict reflects unresolved causes; prevention requires fairness, dialogue and reconciliation",
              steps: [
                [
                  "Identify cause of recurrence.",
                  "Root problem remains or trust is weak.",
                  "M1",
                ],
                [
                  "Suggest prevention.",
                  "Fair rules, dialogue and development.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-peace-23",
              difficulty: "advanced",
              prompt:
                "Outline a response plan for a flash flood in a nearby town.",
              answer: text([
                "warn residents, move people to higher ground, rescue stranded people, provide relief and review safety measures",
                "issue warnings, evacuate, rescue, give food and shelter and learn lessons",
                "warn, evacuate, respond, recover and review",
              ]),
              finalAnswer:
                "Warn, evacuate, rescue, provide relief and review after the flood",
              steps: [
                [
                  "Give immediate actions.",
                  "Warn and evacuate to safety.",
                  "M1",
                ],
                ["Give follow-up actions.", "Rescue, relief and review.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "population-settlement-and-regional-cooperation",
      title: "Population, Settlement and Regional Cooperation",
      description:
        "Describe population change, settlement patterns and Kenya's cooperation with neighbours and regional bodies.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "population-and-settlement-patterns",
          title: "Population and settlement patterns",
          summary:
            "Explain population measures, rural-urban differences, settlement types and urban growth challenges.",
          lesson: {
            objectives: [
              "Define population, density and growth",
              "Compare rural and urban settlements",
              "Explain causes and effects of rural-urban migration",
            ],
            explanation: [
              "Population is the total number of people living in a place. Population density is the number of people per square kilometre, while population change depends on births, deaths and migration. A census is an official count used for planning.",
              "Kenya's population is growing quickly because births exceed deaths and many people move to towns. High growth can strain schools, hospitals, housing and jobs if services do not keep pace.",
              "Rural settlements are often nucleated villages or scattered homesteads near farms. Urban settlements have many people, businesses, schools, hospitals and transport. Settlements may grow from villages to trading centres, towns and cities as trade and services increase.",
              "Rural-urban migration is driven by push factors such as poor services and few jobs, and pull factors such as schools, hospitals, markets and employment. Urban growth brings opportunities but also congestion, pollution, informal settlements and pressure on services.",
            ],
            keyFacts: [
              {
                title: "Population",
                statement: "Total number of people in an area.",
              },
              {
                title: "Density",
                statement: "Number of people per square kilometre.",
              },
              {
                title: "Natural increase",
                statement: "Population grows when births exceed deaths.",
              },
              {
                title: "Migration",
                statement:
                  "Movement of people affecting population distribution.",
              },
            ],
            workedExample: {
              problem:
                "A town has 24,000 people in an area of 12 km². Calculate population density.",
              steps: [
                "Density = population divided by area.",
                "24,000 divided by 12 = 2,000 people per km².",
              ],
              answer: "2,000 people per square kilometre",
            },
            commonMistakes: [
              "Confusing population with density",
              "Thinking migration only reduces population",
              "Ignoring both opportunities and problems of urban growth",
            ],
            realLifeLink:
              "Nairobi and Mombasa grew as trading centres where farmers sold produce and services multiplied, illustrating settlement growth.",
            diagrams: [populationTable, populationNet, settlementFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Population",
              statement: "The total number of people in an area.",
            },
            {
              kind: "definition",
              title: "Density",
              statement: "People per unit of land area.",
            },
            {
              kind: "principle",
              title: "Settlement growth",
              statement:
                "Trade, services and population growth transform villages into towns and cities.",
            },
          ],
          questions: [
            q1(
              "ss8a-pop-01",
              "foundation",
              "Population means:",
              mcq(
                [
                  "The number of houses in an area",
                  "The total number of people in an area",
                  "The size of a town",
                  "The amount of rainfall",
                ],
                1,
              ),
              "The total number of people in an area",
              ["Population counts people, not houses or land."],
            ),
            q1(
              "ss8a-pop-02",
              "foundation",
              "A census is important because it:",
              mcq(
                [
                  "Counts only animals",
                  "Provides official data for planning services",
                  "Measures rainfall",
                  "Counts only voters once",
                ],
                1,
              ),
              "Provides official data for planning services",
              ["Censuses inform planning and resource allocation."],
            ),
            q1(
              "ss8a-pop-03",
              "foundation",
              "Population density is calculated as:",
              mcq(
                [
                  "Area divided by population",
                  "Population divided by area",
                  "Births minus deaths only",
                  "Number of towns",
                ],
                1,
              ),
              "Population divided by area",
              ["Density measures people per unit area."],
            ),
            q1(
              "ss8a-pop-04",
              "foundation",
              "A town has 18,000 people in 9 km². What is its population density?",
              num(2000, "people per km²"),
              "2,000 people per square kilometre",
              ["18,000 divided by 9 equals 2,000."],
            ),
            q1(
              "ss8a-pop-05",
              "foundation",
              "Population increases through:",
              mcq(
                [
                  "Only deaths",
                  "Births and immigration",
                  "Only emigration",
                  "Only floods",
                ],
                1,
              ),
              "Births and immigration",
              ["Births and people moving in increase population."],
            ),
            q1(
              "ss8a-pop-06",
              "foundation",
              "A rural settlement is often:",
              mcq(
                [
                  "A large industrial city",
                  "A village or scattered homesteads near farms",
                  "Only a port",
                  "Only a market in Nairobi",
                ],
                1,
              ),
              "A village or scattered homesteads near farms",
              ["Rural settlements are small and often farming-based."],
            ),
            q1(
              "ss8a-pop-07",
              "foundation",
              "An urban area is characterised by:",
              mcq(
                [
                  "Few people and many farms only",
                  "Many people, businesses, schools and transport",
                  "No services at all",
                  "Only scattered houses",
                ],
                1,
              ),
              "Many people, businesses, schools and transport",
              ["Urban areas have concentrated population and services."],
            ),
            q1(
              "ss8a-pop-08",
              "foundation",
              "A nucleated settlement is one where:",
              mcq(
                [
                  "Houses are scattered widely",
                  "Houses are clustered together",
                  "People live on boats",
                  "There are no houses",
                ],
                1,
              ),
              "Houses are clustered together",
              ["Nucleated means clustered around a centre."],
            ),
            q1(
              "ss8a-pop-09",
              "foundation",
              "People move from rural to urban areas mainly because towns offer:",
              mcq(
                [
                  "Fewer services",
                  "Jobs, schools, hospitals and markets",
                  "More isolation",
                  "No electricity ever",
                ],
                1,
              ),
              "Jobs, schools, hospitals and markets",
              ["Towns attract people through opportunities."],
            ),
            q1(
              "ss8a-pop-10",
              "standard",
              "Study the table. Which factor can cause population growth?",
              mcq(
                [
                  "More deaths",
                  "More births than deaths",
                  "More emigration",
                  "Less immigration",
                ],
                1,
              ),
              "More births than deaths",
              ["Natural increase occurs when births exceed deaths."],
              populationTable,
            ),
            bq({
              key: "ss8a-pop-11",
              difficulty: "standard",
              prompt:
                "Explain two differences between rural and urban life in Kenya.",
              answer: text([
                "rural areas have farms and fewer services while urban areas have many jobs, schools, hospitals and businesses",
                "rural life is quieter and farming-based; urban life is crowded with services and opportunities",
                "settlement size, services and economic activities differ",
              ]),
              finalAnswer:
                "Rural areas are farming-based with fewer services; urban areas have more jobs and services",
              steps: [
                [
                  "Describe rural life.",
                  "Farms, smaller settlements, fewer services.",
                  "M1",
                ],
                [
                  "Describe urban life.",
                  "Many people, jobs, schools and businesses.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-pop-12",
              difficulty: "standard",
              prompt:
                "Identify one push factor and one pull factor for rural-urban migration.",
              answer: text([
                "push factor: few jobs or poor services in rural areas; pull factor: jobs and schools in towns",
                "push: unemployment or lack of facilities; pull: employment and better services",
                "poor rural services push people; urban opportunities pull them",
              ]),
              finalAnswer:
                "Poor rural services push migrants while urban jobs and services pull them",
              steps: [
                [
                  "Give a push factor.",
                  "Few jobs, poor services or land pressure.",
                  "M1",
                ],
                [
                  "Give a pull factor.",
                  "Jobs, schools, hospitals or markets.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-pop-13",
              "standard",
              "Study the settlement flow. Which stage usually comes after a trading centre?",
              mcq(["Village", "Town", "Forest", "Desert"], 1),
              "Town",
              ["Trading centres grow into towns as services increase."],
              settlementFlow,
            ),
            q1(
              "ss8a-pop-14",
              "standard",
              "Which is an opportunity created by urban growth?",
              mcq(
                [
                  "More congestion and pollution",
                  "Greater access to jobs, schools and services",
                  "Complete isolation",
                  "Loss of all markets",
                ],
                1,
              ),
              "Greater access to jobs, schools and services",
              ["Urban growth brings services and economic opportunities."],
            ),
            q1(
              "ss8a-pop-15",
              "standard",
              "Which is a challenge of rapid urban growth?",
              mcq(
                [
                  "More available farmland",
                  "Overcrowding, informal settlements and pressure on services",
                  "Fewer people",
                  "Less need for water",
                ],
                1,
              ),
              "Overcrowding, informal settlements and pressure on services",
              ["Rapid growth can strain urban services."],
            ),
            q1(
              "ss8a-pop-16",
              "standard",
              "In one year a town records 1,200 births, 700 deaths, 300 immigrants and 200 emigrants. What is the natural increase?",
              num(500, "people"),
              "500 people",
              ["Natural increase = births minus deaths = 1,200 - 700."],
            ),
            bq({
              key: "ss8a-pop-17",
              difficulty: "standard",
              prompt:
                "Explain why accurate census data matters for a county government.",
              answer: text([
                "it shows population size, density and needs so services like schools, clinics and water can be planned",
                "census data helps allocate resources where people actually live",
                "accurate counts guide service planning and budgeting",
              ]),
              finalAnswer:
                "Census data guides planning of schools, clinics, water and other services",
              steps: [
                [
                  "Identify the information.",
                  "Population size, distribution and needs.",
                  "M1",
                ],
                [
                  "Link to planning.",
                  "Services and budgets can be allocated correctly.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-pop-18",
              "standard",
              "A settlement where houses stretch along a road or river is likely:",
              mcq(["Nucleated", "Linear", "Scattered only", "Non-existent"], 1),
              "Linear",
              ["Linear settlements follow a line feature."],
            ),
            bq({
              key: "ss8a-pop-19",
              difficulty: "advanced",
              prompt:
                "Analyse two problems caused by rapid rural-urban migration in Kenya.",
              answer: text([
                "it creates overcrowding and informal settlements while straining schools, hospitals, water and transport",
                "pressure on housing and services increases and rural areas may lose young workers",
                "urban congestion plus rural labour loss",
              ]),
              finalAnswer:
                "Rapid migration causes overcrowding/service strain and can weaken rural labour",
              steps: [
                [
                  "Give an urban problem.",
                  "Overcrowding or service pressure.",
                  "M1",
                ],
                [
                  "Give a rural or social effect.",
                  "Loss of labour or family separation.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-pop-20",
              difficulty: "advanced",
              prompt:
                "Evaluate whether Kenya should try to stop rural-urban migration.",
              answer: text([
                "stopping it completely may not be practical because people seek opportunities; better to create rural jobs and improve urban planning",
                "migration can be managed rather than stopped by developing rural services and preparing towns",
                "the goal should be balanced development, not blocking movement",
              ]),
              finalAnswer:
                "Migration is better managed through rural development and urban planning than stopped",
              steps: [
                [
                  "Assess stopping migration.",
                  "It is difficult and may deny opportunities.",
                  "M1",
                ],
                [
                  "Suggest management.",
                  "Rural jobs and better urban services/planning.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-pop-21",
              "advanced",
              "Which statement best explains population density?",
              mcq(
                [
                  "It counts total people in a country only",
                  "It shows how crowded an area is by comparing people to land size",
                  "It measures rainfall",
                  "It counts only births",
                ],
                1,
              ),
              "It shows how crowded an area is by comparing people to land size",
              ["Density relates population to area."],
            ),
            bq({
              key: "ss8a-pop-22",
              difficulty: "advanced",
              prompt:
                "Compare the suitability of nucleated and scattered settlements for farming communities.",
              answer: text([
                "nucleated settlements share services and security but may be far from fields; scattered settlements are near farms but have fewer shared services",
                "nucleated offers community services; scattered offers closeness to farmland",
                "each pattern has advantages depending on farming and service needs",
              ]),
              finalAnswer:
                "Nucleated settlements share services while scattered settlements are closer to farms",
              steps: [
                [
                  "Describe nucleated advantage.",
                  "Shared services and security.",
                  "M1",
                ],
                [
                  "Describe scattered advantage.",
                  "Closer to farmland and fields.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-pop-23",
              difficulty: "advanced",
              prompt:
                "Propose three ways a fast-growing town can manage population pressure.",
              answer: text([
                "expand schools and clinics, improve water and sanitation, and plan housing and transport",
                "invest in services, regulate land use and create employment",
                "service expansion, infrastructure and employment",
              ]),
              finalAnswer:
                "The town can expand services, improve infrastructure and create jobs",
              steps: [
                [
                  "Suggest service action.",
                  "Expand schools, clinics or water.",
                  "M1",
                ],
                [
                  "Suggest planning action.",
                  "Housing, transport or employment.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kenya-regional-and-continental-cooperation",
          title: "Kenya's regional and continental cooperation",
          summary:
            "Describe Kenya's neighbours, the EAC, IGAD and AU, and the benefits and challenges of regional cooperation.",
          lesson: {
            objectives: [
              "Identify Kenya's neighbours and regional bodies",
              "Explain benefits of regional cooperation",
              "Analyse challenges and ways to strengthen cooperation",
            ],
            explanation: [
              "Kenya shares borders with five countries: Somalia, Ethiopia, South Sudan, Uganda and Tanzania. Good relations with neighbours support trade, security and regional stability.",
              "The East African Community brings together Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, the Democratic Republic of Congo and Somalia. It promotes trade, free movement of people, joint infrastructure and peace. IGAD focuses on the Horn of Africa, especially drought, food security and security. The African Union promotes unity and development across the continent.",
              "Regional cooperation helps countries share markets, reduce transport costs, respond to droughts together and prevent conflicts. It also creates jobs and encourages investment.",
              "Challenges include border disputes, smuggling, non-tariff barriers, unequal benefits and weak infrastructure. Kenya can strengthen cooperation through diplomacy, joint projects, fair trade rules, information sharing and community participation.",
            ],
            keyFacts: [
              {
                title: "Kenya's neighbours",
                statement:
                  "Somalia, Ethiopia, South Sudan, Uganda and Tanzania.",
              },
              {
                title: "EAC",
                statement:
                  "Regional body promoting trade, movement and development.",
              },
              {
                title: "IGAD",
                statement:
                  "Horn of Africa cooperation on peace, drought and food security.",
              },
              {
                title: "African Union",
                statement:
                  "Continental body promoting African unity and development.",
              },
            ],
            workedExample: {
              problem:
                "Uganda and Kenya want to increase cross-border trade. Which body can support them?",
              steps: [
                "Both are EAC members.",
                "The EAC promotes regional trade and free movement.",
              ],
              answer: "The East African Community",
            },
            commonMistakes: [
              "Confusing the EAC with the African Union",
              "Thinking regional cooperation only means politics",
              "Ignoring challenges such as smuggling and border disputes",
            ],
            realLifeLink:
              "The Northern Corridor links Mombasa port to Uganda, Rwanda, South Sudan and eastern DR Congo, showing regional trade in action.",
            diagrams: [eacTable, eacFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Regional cooperation",
              statement:
                "Countries working together to solve shared problems and gain mutual benefits.",
            },
            {
              kind: "principle",
              title: "Integration",
              statement:
                "Shared markets, movement and projects increase prosperity and stability.",
            },
            {
              kind: "principle",
              title: "Mutual benefit",
              statement: "Cooperation succeeds when all members gain fairly.",
            },
          ],
          questions: [
            q1(
              "ss8a-eac-01",
              "foundation",
              "How many countries share a border with Kenya?",
              num(5, "countries"),
              "5 countries",
              ["Somalia, Ethiopia, South Sudan, Uganda and Tanzania."],
            ),
            q1(
              "ss8a-eac-02",
              "foundation",
              "EAC stands for:",
              mcq(
                [
                  "East African Community",
                  "European Aid Committee",
                  "Eastern Africa Council",
                  "Ethiopian Aid Community",
                ],
                0,
              ),
              "East African Community",
              ["Recall the full name."],
            ),
            q1(
              "ss8a-eac-03",
              "foundation",
              "The EAC headquarters are in:",
              mcq(["Nairobi", "Arusha", "Kampala", "Dodoma"], 1),
              "Arusha",
              ["The EAC secretariat is based in Arusha, Tanzania."],
            ),
            q1(
              "ss8a-eac-04",
              "foundation",
              "The EAC currently has how many partner states?",
              num(8, "states"),
              "8 states",
              [
                "Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DR Congo and Somalia.",
              ],
            ),
            q1(
              "ss8a-eac-05",
              "foundation",
              "IGAD mainly focuses on cooperation in:",
              mcq(
                [
                  "Only Europe",
                  "The Horn of Africa",
                  "Only Asia",
                  "Only the Americas",
                ],
                1,
              ),
              "The Horn of Africa",
              ["IGAD covers the Horn region."],
            ),
            q1(
              "ss8a-eac-06",
              "foundation",
              "The African Union aims to promote:",
              mcq(
                [
                  "Division between African countries",
                  "Unity, peace and development across Africa",
                  "Only one country's trade",
                  "Colonial rule",
                ],
                1,
              ),
              "Unity, peace and development across Africa",
              ["The AU works for continental cooperation."],
            ),
            q1(
              "ss8a-eac-07",
              "foundation",
              "Regional cooperation means:",
              mcq(
                [
                  "Countries working alone always",
                  "Countries working together on shared problems and benefits",
                  "Only signing documents",
                  "Avoiding all neighbours",
                ],
                1,
              ),
              "Countries working together on shared problems and benefits",
              ["Cooperation involves joint action and benefits."],
            ),
            q1(
              "ss8a-eac-08",
              "foundation",
              "One benefit of the EAC for Kenya is:",
              mcq(
                [
                  "Only losing jobs",
                  "Easier trade and movement across member states",
                  "No contact with neighbours",
                  "Only paying more taxes",
                ],
                1,
              ),
              "Easier trade and movement across member states",
              ["EAC integration supports trade and movement."],
            ),
            q1(
              "ss8a-eac-09",
              "foundation",
              "A challenge facing regional cooperation is:",
              mcq(
                [
                  "Too much peace",
                  "Border disputes, smuggling and unequal benefits",
                  "Too many shared markets",
                  "Perfect infrastructure everywhere",
                ],
                1,
              ),
              "Border disputes, smuggling and unequal benefits",
              ["Cooperation faces practical and political challenges."],
            ),
            q1(
              "ss8a-eac-10",
              "standard",
              "Which body is continental rather than regional?",
              mcq(
                [
                  "EAC",
                  "IGAD",
                  "African Union",
                  "East African Development Bank",
                ],
                2,
              ),
              "African Union",
              ["The AU covers the whole African continent."],
            ),
            q1(
              "ss8a-eac-11",
              "standard",
              "Study the table. Which body focuses on the Horn of Africa?",
              mcq(
                [
                  "East African Community",
                  "IGAD",
                  "African Union",
                  "World Bank",
                ],
                1,
              ),
              "IGAD",
              ["IGAD serves the Horn of Africa."],
              eacTable,
            ),
            bq({
              key: "ss8a-eac-12",
              difficulty: "standard",
              prompt: "Explain two benefits Kenya gains from EAC membership.",
              answer: text([
                "expanded markets for Kenyan goods and easier movement of people and goods across member states",
                "trade opportunities, jobs and regional security cooperation",
                "larger market access plus labour and security benefits",
              ]),
              finalAnswer:
                "EAC membership expands markets, creates jobs and supports regional security",
              steps: [
                [
                  "Give an economic benefit.",
                  "Trade, jobs or investment.",
                  "M1",
                ],
                [
                  "Give another benefit.",
                  "Movement, security or infrastructure.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-eac-13",
              "standard",
              "Non-tariff barriers to regional trade include:",
              mcq(
                [
                  "Fair customs duties only",
                  "Delays, corruption and complicated border procedures",
                  "Free movement of goods",
                  "Shared currency",
                ],
                1,
              ),
              "Delays, corruption and complicated border procedures",
              ["Non-tariff barriers slow trade without being taxes."],
            ),
            q1(
              "ss8a-eac-14",
              "standard",
              "Study the cooperation flow. What should come after a shared need?",
              mcq(["Agreement", "Disaster", "Election only", "Migration"], 0),
              "Agreement",
              ["Countries first agree how to cooperate."],
              eacFlow,
            ),
            q1(
              "ss8a-eac-15",
              "standard",
              "The main difference between the EAC and the AU is that the EAC:",
              mcq(
                [
                  "Covers only East Africa while the AU covers Africa",
                  "Covers all continents",
                  "Has no members",
                  "Only deals with sports",
                ],
                0,
              ),
              "Covers only East Africa while the AU covers Africa",
              ["EAC is regional; AU is continental."],
            ),
            bq({
              key: "ss8a-eac-16",
              difficulty: "standard",
              prompt:
                "Explain how regional infrastructure projects benefit Kenya and its neighbours.",
              answer: text([
                "better roads and ports reduce transport costs, increase trade and create jobs for all connected countries",
                "shared infrastructure improves movement of goods and people and supports regional development",
                "lower costs, more trade and jobs through joint projects",
              ]),
              finalAnswer:
                "Shared infrastructure reduces costs, increases trade and creates jobs",
              steps: [
                [
                  "Identify infrastructure benefit.",
                  "Faster movement and lower transport costs.",
                  "M1",
                ],
                [
                  "Link to trade/jobs.",
                  "More trade and employment for members.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-eac-17",
              "standard",
              "Which statement about EAC free movement is correct?",
              mcq(
                [
                  "People can never visit neighbours",
                  "Citizens of member states can move more freely for work, study and business",
                  "Only tourists may travel",
                  "Borders are completely closed",
                ],
                1,
              ),
              "Citizens of member states can move more freely for work, study and business",
              ["EAC integration supports movement of people."],
            ),
            q1(
              "ss8a-eac-18",
              "standard",
              "Kenya's cooperation with neighbours is important mainly for:",
              mcq(
                [
                  "Ignoring regional problems",
                  "Trade, security and managing shared resources",
                  "Avoiding all agreements",
                  "Keeping borders closed",
                ],
                1,
              ),
              "Trade, security and managing shared resources",
              ["Neighbouring states share economic and security interests."],
            ),
            bq({
              key: "ss8a-eac-19",
              difficulty: "advanced",
              prompt:
                "Evaluate whether regional integration benefits ordinary Kenyan citizens.",
              answer: text([
                "yes, it can lower prices, create jobs and improve services through bigger markets, but benefits depend on fair implementation",
                "integration offers opportunities in trade, work and infrastructure but gains may not reach everyone equally",
                "benefits exist through markets and jobs but require fair policies",
              ]),
              finalAnswer:
                "Regional integration can benefit citizens through trade and jobs but requires fair implementation",
              steps: [
                [
                  "Give a benefit.",
                  "Cheaper goods, jobs or better services.",
                  "M1",
                ],
                [
                  "Give a qualification.",
                  "Benefits must be fairly shared.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ss8a-eac-20",
              "advanced",
              "Bilateral cooperation differs from multilateral cooperation because bilateral involves:",
              mcq(
                [
                  "Only one country",
                  "Two countries working directly together",
                  "All countries in the world",
                  "No countries",
                ],
                1,
              ),
              "Two countries working directly together",
              ["Bilateral means between two parties."],
            ),
            bq({
              key: "ss8a-eac-21",
              difficulty: "advanced",
              prompt:
                "Compare bilateral and multilateral cooperation using one advantage of each.",
              answer: text([
                "bilateral agreements are faster and focused on two countries while multilateral bodies handle wider issues like trade rules and security",
                "bilateral is direct and flexible; multilateral gives broader reach and shared standards",
                "bilateral is quicker; multilateral covers more members and issues",
              ]),
              finalAnswer:
                "Bilateral cooperation is direct and flexible; multilateral cooperation has broader reach",
              steps: [
                [
                  "Give bilateral advantage.",
                  "Direct, quicker agreements.",
                  "M1",
                ],
                [
                  "Give multilateral advantage.",
                  "Broader membership and coverage.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-eac-22",
              difficulty: "advanced",
              prompt:
                "Analyse how porous borders can harm regional security and suggest two solutions.",
              answer: text([
                "porous borders allow smuggling, illegal movement and weapons; solutions include coordinated patrols and shared intelligence",
                "weak border control enables crime and insecurity; patrols, checkpoints and information sharing can help",
                "crime and smuggling risk; joint patrols and intelligence sharing",
              ]),
              finalAnswer:
                "Porous borders enable smuggling and insecurity; joint patrols and intelligence sharing can help",
              steps: [
                [
                  "Identify the risk.",
                  "Smuggling, illegal movement or insecurity.",
                  "M1",
                ],
                [
                  "Suggest solutions.",
                  "Joint patrols, checkpoints or intelligence sharing.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ss8a-eac-23",
              difficulty: "advanced",
              prompt:
                "Design a community project that would promote cooperation between Kenyans and a neighbouring community.",
              answer: text([
                "organise a cross-border trade fair, joint clean-up or shared school exchange to build trust and economic links",
                "a joint market, cultural exchange or infrastructure clean-up can promote cooperation",
                "trade, cultural or environmental project involving both communities",
              ]),
              finalAnswer:
                "A trade fair, cultural exchange or joint clean-up can promote cross-border cooperation",
              steps: [
                ["Choose a project.", "Trade, culture or environment.", "M1"],
                [
                  "Explain the benefit.",
                  "Trust, trade or shared services improve.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
