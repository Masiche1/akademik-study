import { bq, q1, mcq, text, table, flow, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 10 History and Citizenship — expansion strand B.
 * Covers the remaining senior-school sub-strands not addressed by the
 * base strands: political developments and civic life in Kenya,
 * modern nationalism and the effects of global wars in Africa, and
 * global governance and the first industrial revolution. */

/* Shared diagrams --------------------------------------------------- */

const politicalTimeline = flow(
  "Political development in Kenya since independence",
  [
    ["1963", "Kenya gains independence; Jomo Kenyatta becomes Prime Minister."],
    ["1964", "Kenya becomes a republic; Kenyatta is its first President."],
    [
      "1969-78",
      "Kenyatta era: KANU dominance, rapid economic growth, inequality.",
    ],
    [
      "1978-2002",
      "Moi era: one-party state from 1982, pressure for reform, multiparty return in 1992.",
    ],
    [
      "2002-2013",
      "Kibaki era: NARC victory, 2007-08 post-election violence, 2010 Constitution.",
    ],
    [
      "2013-now",
      "Uhuru Kenyatta (2013-2022), then William Ruto (2022- ); devolution and reforms.",
    ],
  ],
  { caption: "Key milestones of Kenyan politics since 1963" },
);

const nationalistTable = table(
  ["Leader", "Country", "Contribution"],
  [
    [
      "Kwame Nkrumah",
      "Ghana",
      "Led Ghana to independence in 1957; Pan-Africanism",
    ],
    [
      "Julius Nyerere",
      "Tanzania",
      "Led Tanganyika to independence; Ujamaa socialism",
    ],
    [
      "Jomo Kenyatta",
      "Kenya",
      "Led Kenya African Union and independence struggle",
    ],
    [
      "Haile Selassie",
      "Ethiopia",
      "Resisted Italian colonisation; Pan-African voice",
    ],
    ["Patrice Lumumba", "Congo", "First Prime Minister of independent Congo"],
    [
      "Thomas Sankara",
      "Burkina Faso",
      "Revolutionary leader; African self-reliance",
    ],
  ],
  "Leading figures of modern African nationalism",
);

/* ================================================================== */
/* Strand: Expansion B — remaining themes in history and citizenship   */
/* ================================================================== */

export const history10ExpandB: StrandSeed = {
  slug: "expansion-b-remaining-themes",
  title:
    "Expansion B: Elections, Nationalism, Global Governance and Industrialisation",
  subStrands: [
    /* -------------------------------------------------------------- */
    /* Sub-strand 1: Political developments and civic life in Kenya    */
    /* -------------------------------------------------------------- */
    {
      slug: "political-development-and-civic-life-in-kenya",
      title: "Political Development and Civic Life in Kenya",
      description:
        "Examine Kenya's political journey since independence, its elections, public participation and national integration.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "political-developments-since-independence",
          title: "Political developments and challenges since independence",
          summary:
            "Trace Kenya's political milestones since 1963 — from Kenyatta's government through one-party rule, multiparty politics and the 2010 Constitution — and the challenges that remain.",
          lesson: {
            objectives: [
              "Outline the major political developments in Kenya since independence",
              "Describe the challenges Kenya has faced, such as ethnicity, corruption and land disputes",
              "Explain the significance of the 2010 Constitution",
            ],
            explanation: [
              "Kenya became independent on 12 December 1963, with Jomo Kenyatta as Prime Minister and then, after the country became a republic in 1964, its first President. Under Kenyatta, Kenya experienced rapid economic growth, but power remained concentrated in the hands of KANU, the dominant party, and a small political and economic elite.",
              "President Daniel arap Moi, who succeeded Kenyatta in 1978, led Kenya into a one-party state in 1982 after an attempted coup. For over a decade Kenyans lived under single-party rule, which suppressed opposition and limited public participation. Mounting domestic and international pressure forced Moi to reintroduce multiparty politics in 1991-92.",
              "In 2002, the National Rainbow Coalition (NARC) defeated KANU and Mwai Kibaki became President — the first peaceful transfer of power to an opposition party. However, the disputed 2007 election triggered the worst post-independence violence, which was stopped by the 2008 National Accord. The new Constitution promulgated in 2010 transformed governance through devolution to 47 counties, a stronger Bill of Rights and independent institutions.",
              "Since 2010, Uhuru Kenyatta (2013-2022) and then William Ruto (2022-) have governed under the new Constitution. Persistent challenges include negative ethnicity, corruption, youth unemployment, land injustices and occasional election disputes. Yet Kenya remains a relatively stable multiparty democracy in a turbulent region.",
            ],
            keyFacts: [
              {
                title: "Independence",
                statement:
                  "12 December 1963; Jomo Kenyatta first Prime Minister, then first President (1964).",
              },
              {
                title: "One-party state",
                statement:
                  "Introduced in 1982 under Moi after the attempted coup; ended with multiparty return in 1992.",
              },
              {
                title: "2007-08 crisis",
                statement:
                  "Disputed election caused post-election violence; resolved by the 2008 National Accord.",
              },
              {
                title: "2010 Constitution",
                statement:
                  "Devolution to 47 counties, Bill of Rights, independent institutions.",
              },
            ],
            workedExample: {
              problem:
                "Which event marked the most significant reform of Kenya's system of government since independence?",
              steps: [
                "The 2010 Constitution introduced devolution, a Bill of Rights and independent institutions.",
                "It replaced parts of the old Independence-era constitution.",
              ],
              answer: "The promulgation of the Constitution of Kenya 2010",
            },
            commonMistakes: [
              "Confusing the 2008 National Accord (which stopped the violence) with the 2010 Constitution (which reformed governance)",
              "Thinking Kenya was a one-party state before independence — it was after 1982",
              "Believing presidents can serve unlimited terms — the 2010 Constitution limits a president to two terms",
              "Confusing KANU (Kenya African National Union, the ruling party) with KAU (Kenya African Union, the earlier nationalist party)",
            ],
            realLifeLink:
              "Kenya's journey from one-party rule to a multiparty democracy shows how citizens' pressure — through protests, civil society and elections — can force governments to reform, a lesson relevant to every democracy.",
            diagrams: [politicalTimeline],
          },
          principles: [
            {
              kind: "convention",
              title: "Independence",
              statement:
                "Kenya became independent on 12 December 1963 under Jomo Kenyatta.",
            },
            {
              kind: "convention",
              title: "One-party state",
              statement:
                "1982-1991: Kenya was ruled by KANU as the sole legal party.",
            },
            {
              kind: "definition",
              title: "Devolution",
              statement:
                "Transfer of powers and resources from national government to the 47 counties.",
            },
            {
              kind: "property",
              title: "Term limit",
              statement:
                "The 2010 Constitution limits a president to two five-year terms.",
            },
          ],
          questions: [
            q1(
              "hist10b-pold-01",
              "foundation",
              "In which year did Kenya gain independence?",
              mcq(["1956", "1960", "1963", "1964"], 2),
              "1963",
              [
                "Kenya gained independence on 12 December 1963.",
                "Recall the date of independence.",
              ],
            ),
            q1(
              "hist10b-pold-02",
              "foundation",
              "Who became Kenya's first Prime Minister at independence?",
              mcq(
                [
                  "Daniel arap Moi",
                  "Jomo Kenyatta",
                  "Mwai Kibaki",
                  "Oginga Odinga",
                ],
                1,
              ),
              "Jomo Kenyatta",
              [
                "Jomo Kenyatta led Kenya to independence in 1963.",
                "Recall the first leader.",
              ],
            ),
            q1(
              "hist10b-pold-03",
              "foundation",
              "In which year was an attempted coup staged against President Moi's government?",
              mcq(["1975", "1978", "1982", "1992"], 2),
              "1982",
              [
                "Air Force servicemen attempted a coup in August 1982.",
                "Recall the coup year.",
              ],
            ),
            q1(
              "hist10b-pold-04",
              "foundation",
              "Which system of government did Kenya adopt in 1982?",
              mcq(
                [
                  "Multiparty democracy",
                  "Federal system",
                  "One-party state under KANU",
                  "Parliamentary republic",
                ],
                2,
              ),
              "One-party state under KANU",
              [
                "In 1982 Kenya became a de jure one-party state.",
                "Recall the 1982 change.",
              ],
            ),
            q1(
              "hist10b-pold-05",
              "standard",
              "Name two political challenges Kenya has faced since independence.",
              text([
                "negative ethnicity and corruption",
                "land disputes and youth unemployment",
                "ethnicity, corruption, land injustices",
              ]),
              "e.g. Negative ethnicity and corruption",
              [
                "Challenges include negative ethnicity, corruption, land disputes and unemployment.",
                "Name any two valid challenges.",
              ],
            ),
            q1(
              "hist10b-pold-06",
              "foundation",
              "In which year was the current Constitution of Kenya promulgated?",
              mcq(["2002", "2005", "2008", "2010"], 3),
              "2010",
              [
                "The Constitution of Kenya 2010 was promulgated on 27 August 2010.",
                "Recall the constitution year.",
              ],
            ),
            q1(
              "hist10b-pold-07",
              "standard",
              "Who became President of Kenya in 2013, the first elected under the new Constitution?",
              mcq(
                [
                  "Mwai Kibaki",
                  "Uhuru Kenyatta",
                  "Raila Odinga",
                  "William Ruto",
                ],
                1,
              ),
              "Uhuru Kenyatta",
              [
                "Uhuru Kenyatta won the 2013 election under the 2010 Constitution.",
                "Recall the 2013 winner.",
              ],
            ),
            q1(
              "hist10b-pold-08",
              "foundation",
              "Who was elected President of Kenya in August 2022?",
              mcq(
                [
                  "Uhuru Kenyatta",
                  "Raila Odinga",
                  "William Ruto",
                  "Musalia Mudavadi",
                ],
                2,
              ),
              "William Ruto",
              [
                "William Ruto won the 2022 presidential election.",
                "Recall the 2022 winner.",
              ],
            ),
            bq({
              key: "hist10b-pold-09",
              difficulty: "standard",
              prompt:
                "State two negative effects of one-party rule in Kenya between 1982 and 1991.",
              answer: text([
                "suppression of opposition and political freedoms; concentration of power in KANU and the presidency",
                "limited public participation; no choice of government through elections",
              ]),
              finalAnswer:
                "e.g. Suppression of opposition and concentration of power in KANU",
              steps: [
                [
                  "One-party rule banned other parties.",
                  "Identify the political effect.",
                  "B1",
                ],
                [
                  "Opposition, press freedom and public participation were suppressed.",
                  "Give a second valid effect.",
                  "B1",
                ],
              ],
              notes: ["Accept any two valid negative effects."],
            }),
            q1(
              "hist10b-pold-10",
              "standard",
              "What triggered the 2007-08 post-election violence in Kenya?",
              mcq(
                [
                  "A military coup",
                  "Disputed presidential election results",
                  "A drought in the Rift Valley",
                  "A border dispute with Uganda",
                ],
                1,
              ),
              "Disputed presidential election results",
              [
                "The 2007 election was disputed, sparking widespread violence.",
                "Recall the cause of the crisis.",
              ],
            ),
            bq({
              key: "hist10b-pold-11",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which the Constitution of Kenya 2010 transformed the country's governance.",
              answer: text([
                "devolved powers and resources to 47 county governments; introduced a stronger Bill of Rights and independent institutions such as the IEBC and commissions",
                "devolution brought government closer to the people; independent commissions improved accountability",
              ]),
              finalAnswer:
                "Devolution to counties and stronger rights and independent institutions",
              steps: [
                [
                  "The Constitution devolved powers to 47 counties.",
                  "Identify the devolution reform.",
                  "M1",
                ],
                [
                  "It also strengthened rights, checks and independent institutions.",
                  "Identify the second reform.",
                  "A1",
                ],
              ],
              notes: ["Award for each valid reform explained."],
            }),
            q1(
              "hist10b-pold-12",
              "foundation",
              "Under the 2010 Constitution, a president may serve a maximum of how many terms?",
              mcq(["One", "Two", "Three", "Unlimited"], 1),
              "Two",
              [
                "The Constitution limits a president to two five-year terms.",
                "Recall the term limit.",
              ],
            ),
            q1(
              "hist10b-pold-13",
              "standard",
              "What is the supreme law of Kenya?",
              mcq(
                [
                  "The Independence Constitution of 1963",
                  "The Constitution of Kenya 2010",
                  "The National Accord of 2008",
                  "The KANU party manifesto",
                ],
                1,
              ),
              "The Constitution of Kenya 2010",
              [
                "The 2010 Constitution is the supreme law.",
                "Recall the supreme law.",
              ],
            ),
            q1(
              "hist10b-pold-14",
              "standard",
              "Name two prominent Kenyan politicians who were assassinated since independence.",
              text([
                "Tom Mboya and JM Kariuki",
                "Tom Mboya and Robert Ouko",
                "Robert Ouko and George Saitoti",
              ]),
              "e.g. Tom Mboya and JM Kariuki",
              [
                "Assassinated leaders include Tom Mboya, JM Kariuki, Robert Ouko and others.",
                "Name any two valid cases.",
              ],
            ),
            q1(
              "hist10b-pold-15",
              "foundation",
              "In which year did Kenya reintroduce multiparty politics?",
              mcq(["1978", "1982", "1991", "2002"], 2),
              "1991",
              [
                "Multiparty politics was reintroduced in 1991 and elections held in 1992.",
                "Recall the multiparty year.",
              ],
            ),
            bq({
              key: "hist10b-pold-16",
              difficulty: "standard",
              prompt:
                "Explain two ways in which public participation strengthens democracy in Kenya.",
              answer: text([
                "citizens influence decisions through voting, petitions, forums and civil society, making government more accountable; participation ensures policies reflect people's needs and promotes transparency",
                "voting makes leaders accountable; public forums allow citizens to question and shape decisions",
              ]),
              finalAnswer:
                "Participation makes government accountable and ensures policies reflect citizens' needs",
              steps: [
                [
                  "Participation lets citizens influence decisions.",
                  "State the first benefit.",
                  "B1",
                ],
                [
                  "It promotes accountability and transparency.",
                  "State the second benefit.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-pold-17",
              "standard",
              "Under which presidents did KANU remain the dominant party?",
              mcq(
                [
                  "Only Kenyatta",
                  "Kenyatta and Moi",
                  "Only Moi",
                  "Kibaki and Uhuru",
                ],
                1,
              ),
              "Kenyatta and Moi",
              [
                "KANU dominated under both Kenyatta (1963-78) and Moi (1978-2002).",
                "Recall the KANU era.",
              ],
            ),
            q1(
              "hist10b-pold-18",
              "advanced",
              "Explain what is meant by 'negative ethnicity' in Kenyan politics.",
              text([
                "using ethnic identity to mobilise support, exclude rivals or justify violence and discrimination; when political competition becomes ethnic rather than issue-based",
                "political mobilisation along ethnic lines leading to discrimination, hatred and conflict between communities",
              ]),
              "Mobilising politics along ethnic lines, causing discrimination and conflict",
              [
                "Negative ethnicity means exploiting ethnic identity for political gain, breeding hatred.",
                "Define negative ethnicity accurately.",
              ],
            ),
            q1(
              "hist10b-pold-19",
              "foundation",
              "Who led Kenya to independence as head of the Kenya African Union (KAU)?",
              mcq(
                [
                  "Oginga Odinga",
                  "Jomo Kenyatta",
                  "Tom Mboya",
                  "Daniel arap Moi",
                ],
                1,
              ),
              "Jomo Kenyatta",
              [
                "Kenyatta led KAU and later became Prime Minister.",
                "Recall the nationalist leader.",
              ],
            ),
            q1(
              "hist10b-pold-20",
              "standard",
              "What is the main land-related challenge Kenya has faced since independence?",
              mcq(
                [
                  "Lack of land for farming",
                  "Historical land injustices and unresolved ownership disputes",
                  "Too much land owned by the government",
                  "Land sold to foreign investors only",
                ],
                1,
              ),
              "Historical land injustices and unresolved ownership disputes",
              [
                "Colonial-era land alienation left injustices and disputes unresolved.",
                "Recall the land challenge.",
              ],
            ),
            q1(
              "hist10b-pold-21",
              "standard",
              "What does devolution mean in the context of the 2010 Constitution?",
              mcq(
                [
                  "Abolishing national government",
                  "Transfer of powers and resources to county governments",
                  "Creating a one-party state",
                  "Extending presidential terms",
                ],
                1,
              ),
              "Transfer of powers and resources to county governments",
              [
                "Devolution devolves powers to the 47 counties.",
                "Define devolution.",
              ],
            ),
            q1(
              "hist10b-pold-22",
              "foundation",
              "In which year did Kenya hold its first election under the 2010 Constitution?",
              mcq(["2007", "2010", "2013", "2017"], 2),
              "2013",
              [
                "The first general election under the new Constitution was held in 2013.",
                "Recall the first election year.",
              ],
            ),
            q1(
              "hist10b-pold-23",
              "advanced",
              "Assess the statement: 'Kenya's biggest post-independence challenge has been political, not economic.'",
              text([
                "partly true because ethnic politics, one-party rule and disputed elections undermined governance, though economic challenges like poverty and unemployment also mattered",
                "debatable — political challenges such as ethnicity and authoritarian rule were central, but economic problems were also severe",
              ]),
              "Political challenges (ethnicity, authoritarianism, disputed elections) were central, though economic issues also mattered",
              [
                "Weigh political versus economic challenges with evidence.",
                "Give a balanced assessment.",
              ],
            ),
            bq({
              key: "hist10b-pold-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that devolution under the 2010 Constitution has strengthened democracy in Kenya.",
              answer: text([
                "devolution has brought government closer to citizens, increased participation and resources to counties, but it has also created new challenges such as county-level corruption and uneven capacity",
                "largely true — counties now deliver services and citizens engage more, though implementation gaps and elite capture remain",
              ]),
              finalAnswer:
                "Devolution has strengthened democracy by decentralising power, though challenges remain",
              steps: [
                [
                  "Devolution brought power and services closer to citizens.",
                  "Give a supporting point.",
                  "M1",
                ],
                [
                  "A balanced evaluation notes remaining challenges.",
                  "Give a counterpoint or qualification.",
                  "A1",
                ],
              ],
              notes: ["Award for a balanced judgement with evidence."],
            }),
            bq({
              key: "hist10b-pold-25",
              difficulty: "advanced",
              prompt:
                "Analyse how the 2007-08 post-election crisis influenced the making of the 2010 Constitution.",
              answer: text([
                "the crisis exposed flaws in the old constitution — winner-takes-all presidency, weak checks and ethnic polarisation; the National Accord and reforms that followed produced a constitution with devolution, a stronger Bill of Rights, term limits and independent institutions",
                "the crisis revealed constitutional flaws, prompting the reforms embodied in the 2010 Constitution",
              ]),
              finalAnswer:
                "The crisis revealed constitutional flaws, prompting reforms embodied in the 2010 Constitution",
              steps: [
                [
                  "The crisis exposed weaknesses of the old constitution.",
                  "Identify the flaws revealed.",
                  "M1",
                ],
                [
                  "Reforms produced devolution, rights and independent institutions.",
                  "Link the crisis to the 2010 Constitution.",
                  "A1",
                ],
              ],
            }),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "elections-and-national-integration",
          title: "Elections in Kenya and national integration",
          summary:
            "Understand how elections are conducted in Kenya, the role of the IEBC, ways of curbing electoral malpractice, and what promotes or limits national integration.",
          lesson: {
            objectives: [
              "Describe how elections are conducted in Kenya and the role of the IEBC",
              "Identify electoral malpractices and measures to curb them",
              "Explain the meaning of national integration and factors that promote or limit it",
            ],
            explanation: [
              "Elections are the mechanism by which Kenyans choose their leaders at all levels — from the President and Members of Parliament to governors, senators, Members of County Assemblies (MCAs) and Members of Parliament. They are conducted by the Independent Electoral and Boundaries Commission (IEBC), an independent constitutional body responsible for voter registration, delimiting constituencies, managing polling and announcing results.",
              "Free and fair elections require a secret ballot, one person one vote, equal access to campaign opportunities, and accurate and transparent counting. Electoral malpractices include bribery, vote buying, ballot stuffing, rigging, hate speech, violence and the misuse of state resources. Measures that curb malpractice include an independent IEBC, a code of conduct for parties and candidates, media monitoring, civil society observation, and the right to challenge results through election petitions in court.",
              "National integration is the process of uniting Kenyans of different ethnic groups, religions, regions and backgrounds into one cohesive nation. It is promoted by shared national symbols (flag, anthem, coat of arms), the Constitution, quality education, devolution, national events and inclusive policies. It is limited by negative ethnicity, religious and regional differences, corruption, poverty and unequal access to resources.",
            ],
            keyFacts: [
              {
                title: "IEBC",
                statement:
                  "Independent Electoral and Boundaries Commission conducts elections.",
              },
              {
                title: "Free and fair election",
                statement:
                  "Secret ballot, one person one vote, transparency, equal opportunity.",
              },
              {
                title: "Malpractices",
                statement:
                  "Bribery, rigging, hate speech, violence, misuse of state resources.",
              },
              {
                title: "National integration",
                statement:
                  "Unifying all Kenyans into one nation despite diversity.",
              },
            ],
            workedExample: {
              problem:
                "A voter is offered money to vote for a particular candidate. What malpractice is this, and how can it be curbed?",
              steps: [
                "Offering money for votes is vote buying/bribery.",
                "It is curbed by an independent IEBC, monitoring, codes of conduct and legal penalties.",
              ],
              answer:
                "Vote buying/bribery; curbed through an independent IEBC, monitoring and legal penalties",
            },
            commonMistakes: [
              "Thinking the President appoints election results — the IEBC is independent",
              "Confusing voters' registration with voter education — both are IEBC roles",
              "Believing national integration means everyone becoming the same — it means unity in diversity",
              "Forgetting that election disputes are resolved by courts through petitions",
            ],
            realLifeLink:
              "Every five years Kenyans exercise their democratic right through elections — the IEBC and citizens' vigilance together safeguard the integrity of the vote that shapes the nation's future.",
            diagrams: [
              table(
                ["Level", "Elected leader"],
                [
                  ["National", "President, Members of Parliament, Senators"],
                  ["County", "Governor, MCAs, Members of County Assembly"],
                  ["Ward", "Ward representatives"],
                ],
                "Elected positions in Kenya",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Free and fair election",
              statement:
                "One conducted by secret ballot, with equal opportunity, transparency and accuracy.",
            },
            {
              kind: "definition",
              title: "National integration",
              statement:
                "The process of uniting diverse groups of Kenyans into one cohesive nation.",
            },
            {
              kind: "property",
              title: "IEBC",
              statement:
                "Independent constitutional body that registers voters and conducts elections.",
            },
            {
              kind: "convention",
              title: "Election petition",
              statement:
                "Legal challenge to election results filed in court within the set time.",
            },
          ],
          questions: [
            q1(
              "hist10b-elect-01",
              "foundation",
              "Which body is responsible for conducting elections in Kenya?",
              mcq(
                [
                  "The Supreme Court",
                  "The IEBC",
                  "The National Assembly",
                  "The President's office",
                ],
                1,
              ),
              "The IEBC",
              [
                "The IEBC conducts elections in Kenya.",
                "Recall the electoral body.",
              ],
            ),
            q1(
              "hist10b-elect-02",
              "foundation",
              "What does IEBC stand for?",
              mcq(
                [
                  "Independent Electoral and Boundary Commission",
                  "Independent Electoral and Boundaries Commission",
                  "Internal Elections and Ballot Commission",
                  "Independent Election Bureau of Kenya",
                ],
                1,
              ),
              "Independent Electoral and Boundaries Commission",
              [
                "IEBC = Independent Electoral and Boundaries Commission.",
                "Recall the full name.",
              ],
            ),
            q1(
              "hist10b-elect-03",
              "foundation",
              "For a presidential candidate to win in Kenya, they must obtain what share of the vote?",
              mcq(
                [
                  "More than 25%",
                  "50% + 1 vote",
                  "Two-thirds of votes",
                  "Any plurality",
                ],
                1,
              ),
              "50% + 1 vote",
              [
                "A presidential candidate needs more than half the votes (50% + 1).",
                "Recall the threshold.",
              ],
            ),
            bq({
              key: "hist10b-elect-04",
              difficulty: "standard",
              prompt:
                "State two features of a free and fair election in Kenya.",
              answer: text([
                "secret ballot and one person one vote; transparency and accurate counting",
                "equal opportunity for all candidates; independent conduct by the IEBC",
              ]),
              finalAnswer: "e.g. Secret ballot and transparency",
              steps: [
                [
                  "Secret ballot and one person one vote.",
                  "State a valid feature.",
                  "B1",
                ],
                [
                  "Transparency, accuracy and equal opportunity.",
                  "State a second valid feature.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-elect-05",
              "standard",
              "How can election results in Kenya be challenged legally?",
              mcq(
                [
                  "Through a military coup",
                  "Through an election petition in court",
                  "Through street protests only",
                  "Through the IEBC chairman alone",
                ],
                1,
              ),
              "Through an election petition in court",
              [
                "Disputes are resolved by courts through election petitions.",
                "Recall the legal remedy.",
              ],
            ),
            q1(
              "hist10b-elect-06",
              "standard",
              "Name two electoral malpractices in Kenya.",
              text([
                "bribery/vote buying and ballot stuffing/rigging",
                "hate speech and violence at polling stations",
                "rigging and misuse of state resources",
              ]),
              "e.g. Bribery and ballot stuffing",
              [
                "Malpractices include bribery, rigging, hate speech, violence and misuse of resources.",
                "Name any two valid malpractices.",
              ],
            ),
            q1(
              "hist10b-elect-07",
              "foundation",
              "Who is responsible for maintaining the voters' register in Kenya?",
              mcq(
                [
                  "The police",
                  "The IEBC",
                  "The county government",
                  "The media",
                ],
                1,
              ),
              "The IEBC",
              [
                "The IEBC registers voters and maintains the register.",
                "Recall the register keeper.",
              ],
            ),
            q1(
              "hist10b-elect-08",
              "standard",
              "What is the role of the media during elections?",
              mcq(
                [
                  "Counting the votes",
                  "Informing voters and monitoring the process",
                  "Registering voters",
                  "Appointing candidates",
                ],
                1,
              ),
              "Informing voters and monitoring the process",
              [
                "The media informs voters and observes/monitors elections.",
                "Recall the media role.",
              ],
            ),
            q1(
              "hist10b-elect-09",
              "foundation",
              "Who is elected to head a county government in Kenya?",
              mcq(
                ["A senator", "A governor", "An MCA", "A Member of Parliament"],
                1,
              ),
              "A governor",
              [
                "Each county elects a governor as its chief executive.",
                "Recall the county head.",
              ],
            ),
            bq({
              key: "hist10b-elect-10",
              difficulty: "standard",
              prompt:
                "State two measures that help curb electoral malpractice in Kenya.",
              answer: text([
                "an independent IEBC; a code of conduct for parties and candidates",
                "media monitoring and civil society observation; legal penalties for offenders",
              ]),
              finalAnswer: "e.g. An independent IEBC and a code of conduct",
              steps: [
                [
                  "Independent electoral management.",
                  "State a valid measure.",
                  "B1",
                ],
                [
                  "Codes of conduct, monitoring and penalties.",
                  "State a second valid measure.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-elect-11",
              "foundation",
              "What does national integration mean?",
              mcq(
                [
                  "Separating ethnic groups",
                  "Uniting all Kenyans into one cohesive nation",
                  "Creating new counties",
                  "Electing more leaders",
                ],
                1,
              ),
              "Uniting all Kenyans into one cohesive nation",
              [
                "National integration unites diverse Kenyans into one nation.",
                "Define national integration.",
              ],
            ),
            q1(
              "hist10b-elect-12",
              "standard",
              "Which of the following best promotes national integration in Kenya?",
              mcq(
                [
                  "Negative ethnicity",
                  "Shared national symbols and inclusive policies",
                  "Regionalism",
                  "Corruption",
                ],
                1,
              ),
              "Shared national symbols and inclusive policies",
              [
                "National symbols, education and inclusive policies promote unity.",
                "Identify the promoting factor.",
              ],
            ),
            q1(
              "hist10b-elect-13",
              "foundation",
              "Which of the following limits national integration in Kenya?",
              mcq(
                [
                  "Quality education",
                  "Negative ethnicity",
                  "Devolution",
                  "National anthem",
                ],
                1,
              ),
              "Negative ethnicity",
              [
                "Negative ethnicity divides Kenyans and limits integration.",
                "Identify the limiting factor.",
              ],
            ),
            q1(
              "hist10b-elect-14",
              "standard",
              "Name two symbols that promote national unity in Kenya.",
              text([
                "the national flag and national anthem",
                "the coat of arms and national motto",
                "the flag, anthem and coat of arms",
              ]),
              "e.g. The national flag and the national anthem",
              [
                "Symbols include the flag, anthem, coat of arms and motto.",
                "Name any two valid symbols.",
              ],
            ),
            q1(
              "hist10b-elect-15",
              "standard",
              "How does devolution help promote national integration?",
              mcq(
                [
                  "It weakens counties",
                  "It brings government and services closer to all Kenyans",
                  "It creates regionalism",
                  "It abolishes elections",
                ],
                1,
              ),
              "It brings government and services closer to all Kenyans",
              [
                "Devolution gives counties power, including marginalised regions.",
                "Explain devolution's role.",
              ],
            ),
            bq({
              key: "hist10b-elect-16",
              difficulty: "advanced",
              prompt:
                "Explain two factors that limit national integration in Kenya.",
              answer: text([
                "negative ethnicity — political mobilisation along ethnic lines breeds hatred and excludes others; poverty and inequality — unequal access to resources fuels resentment between regions and classes",
                "ethnicity and religion; corruption and unequal development",
              ]),
              finalAnswer:
                "e.g. Negative ethnicity and economic inequality limit integration",
              steps: [
                [
                  "Negative ethnicity divides Kenyans.",
                  "Identify the first limiting factor.",
                  "B1",
                ],
                [
                  "Poverty/inequality or corruption also divides.",
                  "Identify a second valid factor.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-elect-17",
              "foundation",
              "What is a Member of the County Assembly (MCA)?",
              mcq(
                [
                  "A national minister",
                  "An elected representative at the ward level",
                  "A member of the Senate",
                  "An IEBC official",
                ],
                1,
              ),
              "An elected representative at the ward level",
              [
                "MCAs are elected at ward level in each county.",
                "Recall the MCA role.",
              ],
            ),
            q1(
              "hist10b-elect-18",
              "standard",
              "What is the IEBC's relationship to the government?",
              mcq(
                [
                  "It is controlled by the President",
                  "It is an independent constitutional commission",
                  "It is part of the police service",
                  "It is appointed by political parties",
                ],
                1,
              ),
              "It is an independent constitutional commission",
              [
                "The IEBC is independent so it can conduct credible elections.",
                "Recall its independence.",
              ],
            ),
            q1(
              "hist10b-elect-19",
              "advanced",
              "An election petition challenging a gubernatorial result must be filed within what period?",
              mcq(["7 days", "21 days", "6 months", "1 year"], 1),
              "21 days",
              [
                "Election petitions must be filed within 21 days of the announcement.",
                "Recall the petition timeline.",
              ],
            ),
            q1(
              "hist10b-elect-20",
              "standard",
              "Which statement best describes a credible election?",
              mcq(
                [
                  "One where the ruling party always wins",
                  "One conducted by secret ballot through an independent commission with transparent counting",
                  "One decided by the President",
                  "One without observers",
                ],
                1,
              ),
              "One conducted by secret ballot through an independent commission with transparent counting",
              [
                "Credibility requires secret ballot, independence and transparency.",
                "Identify the credible process.",
              ],
            ),
            q1(
              "hist10b-elect-21",
              "foundation",
              "Who does a senator represent in Kenya?",
              mcq(
                [
                  "A ward",
                  "A county",
                  "The whole country",
                  "A constituency only",
                ],
                1,
              ),
              "A county",
              [
                "Senators represent counties in the Senate.",
                "Recall the senator's constituency.",
              ],
            ),
            q1(
              "hist10b-elect-22",
              "standard",
              "Name two responsibilities of a Kenyan voter.",
              text([
                "register to vote and vote in elections; respect the election process",
                "vote wisely and accept the results",
                "register, vote and participate in civic activities",
              ]),
              "e.g. Registering to vote and voting in elections",
              [
                "Voters must register and vote responsibly and participate civically.",
                "Name any two valid responsibilities.",
              ],
            ),
            bq({
              key: "hist10b-elect-23",
              difficulty: "advanced",
              prompt:
                "Discuss the importance of elections in a democracy such as Kenya.",
              answer: text([
                "elections let citizens choose leaders and hold them accountable; they enable peaceful transfer of power, give citizens a voice in governance and strengthen legitimacy of the state, though they must be free and fair",
                "elections allow citizens to choose leaders, hold them accountable and ensure peaceful transfer of power",
              ]),
              finalAnswer:
                "Elections enable citizens to choose leaders, hold them accountable and ensure peaceful transfer of power",
              steps: [
                [
                  "Elections let citizens choose leaders.",
                  "State the first importance.",
                  "M1",
                ],
                [
                  "They ensure accountability and peaceful transfer of power.",
                  "State the second importance.",
                  "A1",
                ],
              ],
              notes: [
                "Award for a balanced discussion mentioning accountability.",
              ],
            }),
            bq({
              key: "hist10b-elect-24",
              difficulty: "advanced",
              prompt:
                "Assess the effectiveness of the IEBC in conducting credible elections in Kenya.",
              answer: text([
                "the IEBC is constitutionally independent and has improved voter registration and technology, but disputes over results and allegations of irregularities show credibility remains contested; its effectiveness depends on independence, funding and public trust",
                "mixed record — independence is guaranteed but results remain disputed, so credibility is partial",
              ]),
              finalAnswer:
                "The IEBC's effectiveness is mixed — constitutionally independent yet results remain disputed",
              steps: [
                [
                  "The IEBC is independent and conducts elections.",
                  "State a strength.",
                  "M1",
                ],
                [
                  "Disputed results show credibility is contested.",
                  "State a weakness for balance.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "hist10b-elect-25",
              difficulty: "advanced",
              prompt:
                "Discuss how free and fair elections can promote national integration in Kenya.",
              answer: text([
                "fair elections give every community equal say, reducing grievances that fuel ethnic conflict; shared participation in elections and acceptance of results build a common national identity and trust in institutions",
                "equal participation reduces ethnic grievances and acceptance of results builds national trust",
              ]),
              finalAnswer:
                "Fair elections give all communities equal say and build trust in shared institutions",
              steps: [
                [
                  "Equal participation reduces ethnic grievances.",
                  "Explain the equality effect.",
                  "M1",
                ],
                [
                  "Acceptance of results builds national trust and identity.",
                  "Explain the unity effect.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },

    /* -------------------------------------------------------------- */
    /* Sub-strand 2: Nationalism and global wars in Africa              */
    /* -------------------------------------------------------------- */
    {
      slug: "nationalism-and-global-wars-in-africa",
      title: "Nationalism and the Effects of Global Wars in Africa",
      description:
        "Study modern African nationalism and how the world wars shaped Africa's political and economic future.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "modern-nationalism-in-africa",
          title: "Modern nationalism in Africa",
          summary:
            "Explain the rise of African nationalism, key leaders and movements such as Pan-Africanism and the Mau Mau struggle, and the achievement of independence.",
          lesson: {
            objectives: [
              "Define nationalism and Pan-Africanism",
              "Identify key nationalist leaders and movements in Africa",
              "Explain how African countries achieved independence",
            ],
            explanation: [
              "Nationalism is the desire of a people to govern themselves and control their own affairs. In Africa, nationalism grew in the early 20th century as educated Africans, workers, traders and freedom fighters began demanding an end to colonial rule. Pan-Africanism — the idea that all people of African descent should unite for freedom and dignity — became a powerful force, inspired by leaders like W.E.B. Du Bois and Marcus Garvey.",
              "In Kenya, the Kenya African Union (KAU), formed in 1944 and led by Jomo Kenyatta, was the main nationalist party before it was banned in 1952. The Mau Mau uprising (1952-1960) used armed struggle against British rule, while political negotiations continued. Kenya finally gained independence in 1963 through a combination of armed resistance and diplomatic pressure.",
              "Elsewhere, Kwame Nkrumah led Ghana to independence in 1957 — the first sub-Saharan African colony to be freed — and championed Pan-African unity, co-founding the Organisation of African Unity (OAU) in 1963. Julius Nyerere led Tanganyika (later Tanzania), Patrice Lumumba led Congo, and Haile Selassie resisted Italian colonisation in Ethiopia. The 1960 'Year of Africa' saw 17 countries gain independence in one year.",
              "By the mid-1970s most of Africa was independent, but new challenges emerged: neocolonialism (continued economic control by former powers), political instability, coups and poverty. The OAU was replaced by the African Union in 2002 to promote deeper integration.",
            ],
            keyFacts: [
              {
                title: "Pan-Africanism",
                statement:
                  "Unity of Africans for freedom, dignity and self-determination.",
              },
              {
                title: "Ghana 1957",
                statement:
                  "First sub-Saharan African country to gain independence, under Nkrumah.",
              },
              {
                title: "Mau Mau",
                statement:
                  "Armed struggle in Kenya (1952-1960) against British colonial rule.",
              },
              {
                title: "OAU to AU",
                statement:
                  "Organisation of African Unity (1963) replaced by African Union (2002).",
              },
            ],
            workedExample: {
              problem:
                "Which movement combined armed struggle with political negotiations to win Kenya's independence?",
              steps: [
                "The Mau Mau movement fought British colonial rule from 1952.",
                "Independence in 1963 came through both struggle and negotiation.",
              ],
              answer:
                "The Mau Mau struggle alongside KANU's political negotiations",
            },
            commonMistakes: [
              "Confusing KAU (1944, banned 1952) with KANU (formed 1960, led independence)",
              "Thinking all independence was achieved peacefully — some, like Kenya's Mau Mau and Algeria's war, were armed struggles",
              "Believing the OAU still exists — it became the African Union in 2002",
              "Confusing Kwame Nkrumah (Ghana) with Jomo Kenyatta (Kenya)",
            ],
            realLifeLink:
              "Kenya's own path — from KAU's ban to Mau Mau's sacrifice to Uhuru in 1963 — shows that independence was won through both courage on the battlefield and wisdom at the negotiating table.",
            diagrams: [nationalistTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Nationalism",
              statement:
                "The desire of a people to govern themselves and control their own affairs.",
            },
            {
              kind: "definition",
              title: "Pan-Africanism",
              statement:
                "The movement uniting Africans for freedom and continental solidarity.",
            },
            {
              kind: "convention",
              title: "Year of Africa",
              statement:
                "1960 — seventeen African countries gained independence in one year.",
            },
            {
              kind: "definition",
              title: "Neocolonialism",
              statement:
                "Continued economic and political control by former colonial powers after independence.",
            },
          ],
          questions: [
            q1(
              "hist10b-natl-01",
              "foundation",
              "What is nationalism?",
              mcq(
                [
                  "Loyalty to a foreign power",
                  "The desire of a people to govern themselves and control their own affairs",
                  "A system of colonial administration",
                  "Trading with other nations",
                ],
                1,
              ),
              "The desire of a people to govern themselves and control their own affairs",
              [
                "Nationalism is the drive for self-governance.",
                "Define nationalism.",
              ],
            ),
            q1(
              "hist10b-natl-02",
              "foundation",
              "What does Pan-Africanism advocate?",
              mcq(
                [
                  "Dividing Africa into colonies",
                  "Unity of Africans for freedom and continental solidarity",
                  "European rule of Africa",
                  "Isolation of each African country",
                ],
                1,
              ),
              "Unity of Africans for freedom and continental solidarity",
              [
                "Pan-Africanism calls for African unity and freedom.",
                "Define Pan-Africanism.",
              ],
            ),
            q1(
              "hist10b-natl-03",
              "foundation",
              "Which was the first sub-Saharan African country to gain independence in 1957?",
              mcq(["Kenya", "Nigeria", "Ghana", "Ethiopia"], 2),
              "Ghana",
              [
                "Ghana, under Kwame Nkrumah, became independent in 1957.",
                "Recall the first freed colony.",
              ],
            ),
            q1(
              "hist10b-natl-04",
              "foundation",
              "Who led Ghana to independence and championed Pan-Africanism?",
              mcq(
                [
                  "Julius Nyerere",
                  "Kwame Nkrumah",
                  "Jomo Kenyatta",
                  "Haile Selassie",
                ],
                1,
              ),
              "Kwame Nkrumah",
              [
                "Nkrumah led Ghana to independence in 1957.",
                "Recall the Ghanaian leader.",
              ],
            ),
            q1(
              "hist10b-natl-05",
              "foundation",
              "Which armed struggle fought British colonial rule in Kenya from 1952?",
              mcq(["The Mau Mau", "The KANU", "The Ujamaa", "The ANC"], 0),
              "The Mau Mau",
              [
                "The Mau Mau uprising (1952-1960) resisted British rule.",
                "Recall the Kenyan struggle.",
              ],
            ),
            q1(
              "hist10b-natl-06",
              "standard",
              "In which year was the Organisation of African Unity (OAU) formed?",
              mcq(["1957", "1960", "1963", "2002"], 2),
              "1963",
              [
                "The OAU was founded in 1963 to promote African unity.",
                "Recall the OAU year.",
              ],
            ),
            q1(
              "hist10b-natl-07",
              "standard",
              "Name two methods African nationalists used to win independence.",
              text([
                "armed struggle and political negotiations/diplomacy",
                "peaceful protests and strikes; armed resistance",
                "negotiations and trade boycotts",
              ]),
              "e.g. Armed struggle and political negotiations",
              [
                "Methods included armed struggle, negotiations, protests, strikes and boycotts.",
                "Name any two valid methods.",
              ],
            ),
            q1(
              "hist10b-natl-08",
              "foundation",
              "Which party did Jomo Kenyatta lead to lead Kenya to independence in 1963?",
              mcq(["KAU", "KANU", "NARC", "ODM"], 1),
              "KANU",
              [
                "KANU, formed in 1960, led Kenya to independence.",
                "Recall the independence party.",
              ],
            ),
            q1(
              "hist10b-natl-09",
              "standard",
              "Why did colonial powers resist African independence?",
              mcq(
                [
                  "They wanted to spread democracy",
                  "They benefited economically from controlling African resources and labour",
                  "They feared African culture",
                  "They wanted to reduce their populations",
                ],
                1,
              ),
              "They benefited economically from controlling African resources and labour",
              [
                "Colonial rule exploited African resources, land and labour for European profit.",
                "Recall the economic motive.",
              ],
            ),
            q1(
              "hist10b-natl-10",
              "foundation",
              "What was the first African nationalist political party in Kenya, formed in 1944?",
              mcq(["KANU", "KAU", "KADU", "FORD"], 1),
              "KAU",
              [
                "The Kenya African Union (KAU) was formed in 1944.",
                "Recall the first party.",
              ],
            ),
            q1(
              "hist10b-natl-11",
              "standard",
              "Besides Kenya's Mau Mau, name another African armed struggle for independence.",
              text([
                "Algeria's war against France; FRELIMO in Mozambique; Angola's liberation war",
                "the Algerian struggle or Mozambique's FRELIMO",
                "Angola and Algeria fought armed liberation wars",
              ]),
              "e.g. Algeria's war of independence or Mozambique's FRELIMO",
              [
                "Algeria, Mozambique, Angola and others fought armed struggles.",
                "Name any valid example.",
              ],
            ),
            q1(
              "hist10b-natl-12",
              "foundation",
              "What is the 'Year of Africa'?",
              mcq(
                [
                  "The year of Kenya's independence",
                  "1960, when 17 African countries gained independence",
                  "The year the OAU was formed",
                  "1945, when WWII ended",
                ],
                1,
              ),
              "1960, when 17 African countries gained independence",
              [
                "1960 is called the Year of Africa for the wave of independences.",
                "Define the Year of Africa.",
              ],
            ),
            q1(
              "hist10b-natl-13",
              "standard",
              "State two achievements of the Pan-African movement.",
              text([
                "it inspired independence movements across Africa; it led to the formation of the OAU",
                "it united African leaders and promoted African dignity and solidarity",
                "it helped create continental institutions like the OAU and later the AU",
              ]),
              "e.g. Inspiring independence movements and forming the OAU",
              [
                "Achievements include inspiring nationalism and creating continental bodies.",
                "Name any two valid achievements.",
              ],
            ),
            bq({
              key: "hist10b-natl-14",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which World War II fuelled African nationalism.",
              answer: text([
                "African soldiers who fought for the Allies saw that Europeans could be defeated, raising political awareness; the war weakened colonial economies and powers, creating space for demands for self-government",
                "war service raised African political awareness and weakened colonial powers, fuelling demands for independence",
              ]),
              finalAnswer:
                "WWII raised African political awareness and weakened colonial powers",
              steps: [
                [
                  "African soldiers experienced the war, raising awareness.",
                  "Explain the awareness effect.",
                  "M1",
                ],
                [
                  "Weakened colonial powers faced stronger demands for freedom.",
                  "Explain the power effect.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-natl-15",
              "standard",
              "What is neocolonialism?",
              mcq(
                [
                  "Direct colonial rule",
                  "Continued economic and political control by former colonial powers after independence",
                  "A type of tribal government",
                  "Trading only with Europe",
                ],
                1,
              ),
              "Continued economic and political control by former colonial powers after independence",
              [
                "Neocolonialism is economic domination after formal independence.",
                "Define neocolonialism.",
              ],
            ),
            q1(
              "hist10b-natl-16",
              "standard",
              "What did Kwame Nkrumah advocate beyond Ghana's independence?",
              mcq(
                [
                  "Returning to British rule",
                  "Immediate independence for all Africa and continental unity",
                  "Joining the Commonwealth forever",
                  "African isolationism",
                ],
                1,
              ),
              "Immediate independence for all Africa and continental unity",
              [
                "Nkrumah pushed for total African liberation and unity.",
                "Recall Nkrumah's vision.",
              ],
            ),
            q1(
              "hist10b-natl-17",
              "foundation",
              "In which decades did most African countries gain independence?",
              mcq(
                ["1900s-1910s", "1930s-1940s", "1950s-1960s", "1980s-1990s"],
                2,
              ),
              "1950s-1960s",
              [
                "Most independences came in the 1950s and 1960s.",
                "Recall the independence wave.",
              ],
            ),
            q1(
              "hist10b-natl-18",
              "standard",
              "What role did educated Africans play in the nationalist struggle?",
              mcq(
                [
                  "They stayed loyal to colonial powers",
                  "They articulated nationalist demands, organised parties and led negotiations",
                  "They only worked as teachers",
                  "They opposed independence",
                ],
                1,
              ),
              "They articulated nationalist demands, organised parties and led negotiations",
              [
                "Educated Africans led parties, wrote petitions and negotiated with colonial powers.",
                "Explain their role.",
              ],
            ),
            bq({
              key: "hist10b-natl-19",
              difficulty: "advanced",
              prompt:
                "Discuss two challenges facing African nations after independence.",
              answer: text([
                "neocolonialism — continued economic dependence on former powers; political instability — coups, one-party states and conflicts fuelled by ethnic divisions and corruption",
                "economic dependence (neocolonialism) and political instability such as coups and ethnic conflicts",
              ]),
              finalAnswer:
                "Neocolonialism and political instability were key post-independence challenges",
              steps: [
                [
                  "Neocolonial economic dependence.",
                  "Identify an economic challenge.",
                  "B1",
                ],
                [
                  "Political instability, coups or ethnic conflict.",
                  "Identify a political challenge.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-natl-20",
              "foundation",
              "Kwame Nkrumah was the nationalist leader of which country?",
              mcq(["Nigeria", "Ghana", "Kenya", "Tanzania"], 1),
              "Ghana",
              [
                "Nkrumah led Ghana to independence in 1957.",
                "Recall his country.",
              ],
            ),
            q1(
              "hist10b-natl-21",
              "standard",
              "Were strikes and trade union actions part of the nationalist struggle?",
              mcq(
                [
                  "No, they were banned everywhere",
                  "Yes, workers used strikes and boycotts to pressure colonial rule",
                  "Only after independence",
                  "Only in Europe",
                ],
                1,
              ),
              "Yes, workers used strikes and boycotts to pressure colonial rule",
              [
                "Workers' strikes and boycotts were key forms of resistance.",
                "Confirm the role of unions.",
              ],
            ),
            q1(
              "hist10b-natl-22",
              "advanced",
              "Explain the positive impact of African nationalism on the continent.",
              text([
                "it ended colonial rule and restored African self-determination; it fostered pride, solidarity and continental institutions such as the OAU/AU that continue to shape Africa's affairs",
                "it freed Africa from colonial rule and created continental unity through bodies like the OAU/AU",
              ]),
              "It ended colonial rule, restored self-determination and built continental unity",
              [
                "Nationalism freed Africa and created unity institutions.",
                "Explain the positive impact.",
              ],
            ),
            q1(
              "hist10b-natl-23",
              "standard",
              "What did the Organisation of African Unity become in 2002?",
              mcq(
                [
                  "The Commonwealth",
                  "The African Union",
                  "The United Nations",
                  "ECOWAS",
                ],
                1,
              ),
              "The African Union",
              [
                "The OAU was replaced by the African Union in 2002.",
                "Recall the successor body.",
              ],
            ),
            bq({
              key: "hist10b-natl-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the relative success of armed struggle versus political negotiation in winning African independence.",
              answer: text([
                "both methods succeeded — armed struggles like Kenya's Mau Mau and Algeria's war forced concessions, while negotiations achieved independence in Ghana, Nigeria and elsewhere; the best outcome came where struggle and diplomacy were combined",
                "both were effective — armed struggle in some countries, negotiation in others, with combined approaches most successful",
              ]),
              finalAnswer:
                "Both armed struggle and negotiation won independence; combined approaches were most effective",
              steps: [
                [
                  "Armed struggle succeeded in some countries.",
                  "Give an example or general point.",
                  "M1",
                ],
                [
                  "Negotiation also succeeded; combining both was most effective.",
                  "Give the comparative judgement.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "hist10b-natl-25",
              difficulty: "advanced",
              prompt:
                "Assess the lasting legacy of Pan-Africanism for modern Africa.",
              answer: text([
                "Pan-Africanism gave Africa continental unity through the OAU/AU, inspired liberation movements and promoted African identity, but its vision of political federation remains unrealised amid national interests",
                "it created continental unity and inspired liberation, though full political integration remains incomplete",
              ]),
              finalAnswer:
                "Pan-Africanism built continental unity and inspired liberation, though federation remains unrealised",
              steps: [
                [
                  "It inspired liberation and African identity.",
                  "State a positive legacy.",
                  "M1",
                ],
                [
                  "Its federation vision remains incomplete.",
                  "State a limitation.",
                  "A1",
                ],
              ],
            }),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "effects-of-global-wars-on-africa",
          title: "Effects of the global wars on Africa",
          summary:
            "Examine how the First and Second World Wars and the Cold War affected Africa politically and economically, and fuelled decolonisation.",
          lesson: {
            objectives: [
              "Describe African involvement in the world wars",
              "Explain the economic and political effects of the wars on Africa",
              "Link the wars to the growth of nationalism and decolonisation",
            ],
            explanation: [
              "During World War I (1914-1918), African soldiers — known as askaris — and carriers were conscripted by European colonial powers to fight in Europe and Africa. Africans bore heavy burdens: men were taken from farms, economies were drained to support the war effort, and taxation increased. Yet the war also exposed the contradictions of colonial rule — Africans fought for freedom abroad while denied it at home.",
              "World War II (1939-1945) drew even more Africans into military service and war industries. The war severely disrupted African economies but also transformed politics. The Atlantic Charter's promise of self-determination inspired nationalist leaders; African soldiers returned with new ideas and confidence; and weakened European powers could no longer afford to hold colonies. Nationalist movements surged, leading to independence in the 1950s-60s.",
              "After WWII the world split into Cold War blocs led by the USA and the USSR, whose rivalry played out in Africa through proxy conflicts, arms sales and economic dependence. Newly independent states were pressured to choose sides, which sometimes fuelled internal conflicts. Nevertheless, the United Nations (formed in 1945) supported decolonisation, and by the 1970s most of Africa was free.",
            ],
            keyFacts: [
              {
                title: "WWI (1914-1918)",
                statement:
                  "Africans conscripted as askaris and carriers; economies drained.",
              },
              {
                title: "WWII (1939-1945)",
                statement:
                  "Larger African involvement; boosted nationalism and decolonisation.",
              },
              {
                title: "Cold War",
                statement:
                  "USA-USSR rivalry created proxy conflicts and dependence in Africa.",
              },
              {
                title: "UN 1945",
                statement:
                  "Founded after WWII; supported self-determination and decolonisation.",
              },
            ],
            workedExample: {
              problem:
                "Why did African nationalism grow faster after WWII than after WWI?",
              steps: [
                "WWII involved more Africans as soldiers and workers, raising awareness.",
                "It weakened colonial powers and the UN backed self-determination.",
              ],
              answer:
                "WWII raised political awareness and weakened colonial powers, accelerating nationalism",
            },
            commonMistakes: [
              "Thinking Africans were not involved in the world wars — millions served as askaris, carriers and workers",
              "Believing the wars only harmed Africa — they also fuelled nationalism and independence",
              "Confusing the League of Nations (after WWI) with the UN (after WWII)",
              "Thinking the Cold War was a hot war — it was a rivalry without direct fighting between superpowers",
            ],
            realLifeLink:
              "The askaris who fought in the world wars returned home with new ideas about freedom — their sacrifice helped plant the seeds of the independence movements that reshaped Africa.",
            diagrams: [
              flow(
                "How the world wars affected Africa",
                [
                  [
                    "WWI 1914-18",
                    "Conscription of askaris; economic strain on colonies.",
                  ],
                  [
                    "WWII 1939-45",
                    "More African soldiers and workers; weakened colonial powers.",
                  ],
                  [
                    "Rising nationalism",
                    "Returnees spread ideas of freedom; nationalist parties grow.",
                  ],
                  [
                    "Decolonisation",
                    "UN and superpower rivalry push independence in the 1950s-60s.",
                  ],
                  [
                    "Cold War effects",
                    "Proxy conflicts and economic dependence shape new states.",
                  ],
                ],
                { caption: "From war to independence and Cold War rivalry" },
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Askari",
              statement:
                "African soldier who fought for European colonial powers in the world wars.",
            },
            {
              kind: "definition",
              title: "Conscription",
              statement:
                "Forcing people into military service against their will.",
            },
            {
              kind: "convention",
              title: "WWI years",
              statement: "1914-1918.",
            },
            {
              kind: "convention",
              title: "WWII years",
              statement: "1939-1945.",
            },
          ],
          questions: [
            q1(
              "hist10b-ww-01",
              "foundation",
              "During which years did World War I take place?",
              mcq(["1905-1910", "1914-1918", "1939-1945", "1950-1955"], 1),
              "1914-1918",
              ["WWI lasted from 1914 to 1918.", "Recall WWI dates."],
            ),
            q1(
              "hist10b-ww-02",
              "foundation",
              "During which years did World War II take place?",
              mcq(["1914-1918", "1929-1933", "1939-1945", "1948-1955"], 2),
              "1939-1945",
              ["WWII lasted from 1939 to 1945.", "Recall WWII dates."],
            ),
            q1(
              "hist10b-ww-03",
              "standard",
              "How were Africans involved in World War I?",
              mcq(
                [
                  "Only as observers",
                  "As conscripted soldiers (askaris) and carriers supporting the war effort",
                  "Only in Europe as diplomats",
                  "They were not involved at all",
                ],
                1,
              ),
              "As conscripted soldiers (askaris) and carriers supporting the war effort",
              [
                "Africans served as askaris and carriers in both wars.",
                "Describe African involvement.",
              ],
            ),
            q1(
              "hist10b-ww-04",
              "foundation",
              "What is World War I commonly called?",
              mcq(
                [
                  "The Cold War",
                  "The Great War",
                  "The Industrial War",
                  "The Pacific War",
                ],
                1,
              ),
              "The Great War",
              ["WWI is also known as the Great War.", "Recall the nickname."],
            ),
            q1(
              "hist10b-ww-05",
              "standard",
              "What was a major economic effect of the world wars on Africa?",
              mcq(
                [
                  "Africa's economies boomed",
                  "Increased exploitation as colonial powers drained African resources for the war",
                  "Africa became self-sufficient",
                  "Trade with Europe ended completely",
                ],
                1,
              ),
              "Increased exploitation as colonial powers drained African resources for the war",
              [
                "Wars intensified economic exploitation of colonies.",
                "Explain the economic effect.",
              ],
            ),
            q1(
              "hist10b-ww-06",
              "foundation",
              "Which war most fuelled the growth of African nationalism?",
              mcq(
                [
                  "The Crimean War",
                  "World War II",
                  "The Boer War",
                  "The Napoleonic Wars",
                ],
                1,
              ),
              "World War II",
              [
                "WWII exposed colonial weakness and raised African political awareness.",
                "Identify the key war.",
              ],
            ),
            bq({
              key: "hist10b-ww-07",
              difficulty: "standard",
              prompt: "State two effects of World War II on Africa.",
              answer: text([
                "growth of nationalism and demands for independence; increased African participation as soldiers and workers",
                "weakened colonial economies and powers; rise of independence movements",
              ]),
              finalAnswer:
                "Rising nationalism and greater African participation in the war",
              steps: [
                ["African participation increased.", "State one effect.", "B1"],
                [
                  "Nationalism and decolonisation grew.",
                  "State a second valid effect.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-ww-08",
              "foundation",
              "Which international organisation was formed after World War I?",
              mcq(
                [
                  "The United Nations",
                  "The League of Nations",
                  "NATO",
                  "The African Union",
                ],
                1,
              ),
              "The League of Nations",
              [
                "The League of Nations was created after WWI.",
                "Recall the post-WWI body.",
              ],
            ),
            q1(
              "hist10b-ww-09",
              "foundation",
              "Which international organisation was founded in 1945 after WWII?",
              mcq(
                [
                  "The League of Nations",
                  "The United Nations",
                  "The Commonwealth",
                  "ECOWAS",
                ],
                1,
              ),
              "The United Nations",
              [
                "The UN was founded in 1945 after WWII.",
                "Recall the post-WWII body.",
              ],
            ),
            q1(
              "hist10b-ww-10",
              "foundation",
              "The Cold War was primarily a rivalry between which two superpowers?",
              mcq(
                [
                  "USA and China",
                  "USA and USSR",
                  "Britain and France",
                  "Germany and Italy",
                ],
                1,
              ),
              "USA and USSR",
              [
                "The Cold War pitted the USA against the USSR.",
                "Recall the superpowers.",
              ],
            ),
            q1(
              "hist10b-ww-11",
              "standard",
              "What is a 'proxy conflict' in the context of the Cold War?",
              mcq(
                [
                  "A war between the USA and USSR directly",
                  "A conflict in a third country where superpowers support opposing sides",
                  "A trade dispute",
                  "A sporting rivalry",
                ],
                1,
              ),
              "A conflict in a third country where superpowers support opposing sides",
              [
                "Proxy wars were fought in Africa and elsewhere by superpower clients.",
                "Define proxy conflict.",
              ],
            ),
            q1(
              "hist10b-ww-12",
              "foundation",
              "What were African soldiers who fought for colonial powers in the world wars called?",
              mcq(["Askari", "Mau Mau", "Harambee", "Ujamaa"], 0),
              "Askari",
              [
                "Askari were African soldiers in colonial armies.",
                "Recall the term.",
              ],
            ),
            bq({
              key: "hist10b-ww-13",
              difficulty: "standard",
              prompt:
                "State two positive effects the world wars had on Africa.",
              answer: text([
                "growth of nationalism and independence movements; increased African political awareness and participation",
                "development of African leadership and exposure to new ideas; weakening of colonial powers",
              ]),
              finalAnswer:
                "Rising nationalism and increased political awareness among Africans",
              steps: [
                ["Nationalism grew.", "State a positive effect.", "B1"],
                [
                  "Awareness/leadership developed.",
                  "State a second valid effect.",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "hist10b-ww-14",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which World War I affected African economies.",
              answer: text([
                "colonial powers increased taxation and requisitioned African crops, labour and resources for the war, draining economies; infrastructure was built mainly to serve war logistics rather than African development, deepening dependence",
                "higher taxes and resource extraction drained economies, while war-built infrastructure served colonial needs not African development",
              ]),
              finalAnswer:
                "Increased taxation/exploitation and war-oriented infrastructure drained African economies",
              steps: [
                [
                  "Taxes and requisitions increased.",
                  "Explain the fiscal burden.",
                  "M1",
                ],
                [
                  "Infrastructure served war needs, not development.",
                  "Explain the structural effect.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-ww-15",
              "foundation",
              "What does conscription mean?",
              mcq(
                [
                  "Voluntary military service",
                  "Forcing people into military service against their will",
                  "Paying soldiers their wages",
                  "Discharging soldiers",
                ],
                1,
              ),
              "Forcing people into military service against their will",
              [
                "Conscription is compulsory military recruitment.",
                "Define conscription.",
              ],
            ),
            q1(
              "hist10b-ww-16",
              "standard",
              "After which war did African independence movements grow fastest?",
              mcq(
                [
                  "World War I",
                  "World War II",
                  "The Cold War",
                  "The Napoleonic Wars",
                ],
                1,
              ),
              "World War II",
              [
                "WWII's aftermath saw the fastest growth of nationalism.",
                "Identify the pivotal war.",
              ],
            ),
            q1(
              "hist10b-ww-17",
              "standard",
              "Belgian colonial rule in Rwanda and Burundi is linked to which later conflict?",
              mcq(
                [
                  "The Mau Mau uprising",
                  "The 1994 Rwandan genocide fuelled by ethnic divisions",
                  "The Boer War",
                  "The Scramble for Africa",
                ],
                1,
              ),
              "The 1994 Rwandan genocide fuelled by ethnic divisions",
              [
                "Colonial rule entrenched Hutu-Tutsi divisions, contributing to the genocide.",
                "Link colonialism to the conflict.",
              ],
            ),
            q1(
              "hist10b-ww-18",
              "foundation",
              "The Cold War divided the world into how many main blocs?",
              mcq(["One", "Two", "Three", "Five"], 1),
              "Two",
              [
                "The Cold War created two blocs: Western and Eastern.",
                "Recall the blocs.",
              ],
            ),
            bq({
              key: "hist10b-ww-19",
              difficulty: "advanced",
              prompt:
                "Discuss two negative effects of the global wars on Africa.",
              answer: text([
                "economic exploitation — colonial powers drained African resources and labour to fund the wars; social disruption — conscription, famines and infrastructure damage destabilised African societies",
                "economic exploitation of African resources and social disruption from conscription and famines",
              ]),
              finalAnswer:
                "Economic exploitation and social disruption were major negative effects",
              steps: [
                [
                  "Economic exploitation drained resources.",
                  "Explain an economic harm.",
                  "M1",
                ],
                [
                  "Social disruption and loss of life occurred.",
                  "Explain a social harm.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-ww-20",
              "foundation",
              "In which year did World War II end?",
              mcq(["1918", "1939", "1945", "1950"], 2),
              "1945",
              ["WWII ended in 1945.", "Recall the end year."],
            ),
            q1(
              "hist10b-ww-21",
              "standard",
              "How did wartime propaganda affect African political awareness?",
              mcq(
                [
                  "It kept Africans ignorant",
                  "It exposed the contradictions of colonial rule and spread ideas of freedom",
                  "It only affected Europeans",
                  "It had no effect",
                ],
                1,
              ),
              "It exposed the contradictions of colonial rule and spread ideas of freedom",
              [
                "Propaganda and war service raised African political consciousness.",
                "Explain the propaganda effect.",
              ],
            ),
            q1(
              "hist10b-ww-22",
              "advanced",
              "Explain the link between the world wars and African decolonisation.",
              text([
                "the wars weakened colonial powers economically and militarily; they raised African nationalism and the UN supported self-determination, creating conditions for independence in the 1950s-60s",
                "weakened colonial powers plus rising African nationalism and UN support for self-determination led to independence",
              ]),
              "The wars weakened colonial powers and fuelled nationalism, enabling decolonisation",
              [
                "Weakened powers plus rising nationalism led to independence.",
                "Explain the causal link.",
              ],
            ),
            q1(
              "hist10b-ww-23",
              "standard",
              "Besides soldiers, what did African colonies provide to the Allied war effort?",
              mcq(
                [
                  "Nothing",
                  "Labour, raw materials and agricultural produce",
                  "Only medical care",
                  "Only ships",
                ],
                1,
              ),
              "Labour, raw materials and agricultural produce",
              [
                "Colonies supplied labour, raw materials and food for the war.",
                "List African contributions.",
              ],
            ),
            bq({
              key: "hist10b-ww-24",
              difficulty: "advanced",
              prompt:
                "Evaluate whether the world wars did more harm than good for Africa.",
              answer: text([
                "the harm was real — exploitation, loss of life and economic disruption — but the wars also accelerated nationalism and independence; judged overall, the political gains of decolonisation outweighed the immediate costs",
                "more harm short-term but lasting good through independence — a balanced judgement is acceptable",
              ]),
              finalAnswer:
                "The wars caused immediate harm but their long-term political gains, especially decolonisation, were greater",
              steps: [
                [
                  "Acknowledge the harms: exploitation and disruption.",
                  "State the negative side.",
                  "M1",
                ],
                [
                  "Weigh against gains: nationalism and independence.",
                  "Give a balanced judgement.",
                  "A1",
                ],
              ],
              notes: [
                "Accept a well-argued judgement either way if evidence is given.",
              ],
            }),
            bq({
              key: "hist10b-ww-25",
              difficulty: "advanced",
              prompt:
                "Analyse how the Cold War affected the development of African states.",
              answer: text([
                "superpower rivalry turned Africa into a proxy arena — arms and aid flowed to chosen regimes, fuelling conflicts and coups; it also deepened economic dependence as states borrowed from rival blocs, though it did not directly cause Africa's internal problems",
                "proxy conflicts, coups and economic dependence deepened through superpower rivalry",
              ]),
              finalAnswer:
                "The Cold War fuelled proxy conflicts, coups and economic dependence in Africa",
              steps: [
                [
                  "Proxy conflicts and coups were supported by superpowers.",
                  "Explain the political effect.",
                  "M1",
                ],
                [
                  "Economic dependence deepened through bloc borrowing.",
                  "Explain the economic effect.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },

    /* -------------------------------------------------------------- */
    /* Sub-strand 3: Global governance and the industrial revolution    */
    /* -------------------------------------------------------------- */
    {
      slug: "global-governance-and-industrialisation",
      title: "Global Governance and the Industrial Revolution",
      description:
        "Explore how nations cooperate through global governance institutions, and how the first industrial revolution changed the world and Africa.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "global-governance",
          title: "Global governance",
          summary:
            "Understand global governance — the institutions, agencies and cooperation through which nations address shared problems such as peace, health, development and human rights.",
          lesson: {
            objectives: [
              "Define global governance and its importance",
              "Identify major global institutions and their roles",
              "Explain how global governance addresses issues like peace, health and development",
            ],
            explanation: [
              "Global governance is the system by which nations, through international organisations, rules and cooperation, manage problems that no single country can solve alone — such as war, disease, climate change, refugees and poverty. It rests on the idea that shared problems require shared solutions.",
              "The United Nations (UN), founded in 1945 and headquartered in New York, is the central body of global governance. Its General Assembly includes all member states; the Security Council, with five permanent members (USA, UK, France, Russia, China), maintains peace and can authorise action; the International Court of Justice (ICJ) at The Hague settles disputes between states. Specialised agencies — WHO (health), UNESCO (education, science, culture), UNICEF (children), FAO (food), ILO (labour) — handle specific issues, while the World Bank and IMF support development finance.",
              "Non-governmental organisations (NGOs) and civil society also play a role in global governance by advocating for human rights, delivering aid and monitoring governments. Kenya participates actively: it hosts UN-Habitat, contributes troops to UN peacekeeping missions and engages in regional bodies such as the African Union and IGAD. Challenges to global governance include unequal power between states, funding gaps, sovereignty concerns and the difficulty of enforcing decisions.",
            ],
            keyFacts: [
              {
                title: "UN",
                statement:
                  "Founded 1945, HQ New York; General Assembly + Security Council + ICJ.",
              },
              {
                title: "Security Council",
                statement:
                  "Five permanent members hold veto power to maintain peace.",
              },
              {
                title: "Specialised agencies",
                statement:
                  "WHO, UNESCO, UNICEF, FAO, ILO tackle specific global issues.",
              },
              {
                title: "Kenya's role",
                statement: "Hosts UN-Habitat; contributes to UN peacekeeping.",
              },
            ],
            workedExample: {
              problem:
                "A conflict between two countries threatens regional peace. Which UN body would primarily address it?",
              steps: [
                "The Security Council is responsible for maintaining international peace and security.",
                "It can authorise peacekeeping or sanctions.",
              ],
              answer: "The UN Security Council",
            },
            commonMistakes: [
              "Confusing the UN General Assembly (all members, recommendations) with the Security Council (power to act)",
              "Thinking the ICJ enforces decisions — it gives judgments states must comply with voluntarily",
              "Believing only governments matter — NGOs and civil society also shape global governance",
              "Forgetting the veto power of the five permanent Security Council members",
            ],
            realLifeLink:
              "Nairobi hosts UN-Habitat, the UN agency for human settlements — a reminder that Kenya is not just a participant in global governance but a host to institutions that shape cities worldwide.",
            diagrams: [
              table(
                ["Institution", "Main role"],
                [
                  [
                    "UN General Assembly",
                    "All member states; debates and recommends",
                  ],
                  [
                    "Security Council",
                    "Maintains peace; five permanent members",
                  ],
                  ["ICJ", "Settles disputes between states (The Hague)"],
                  [
                    "WHO / UNESCO / UNICEF",
                    "Health / education-culture / children",
                  ],
                  [
                    "World Bank / IMF",
                    "Development finance / monetary stability",
                  ],
                ],
                "Key institutions of global governance",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Global governance",
              statement:
                "Cooperation of nations through institutions to manage shared global problems.",
            },
            {
              kind: "property",
              title: "UN Security Council",
              statement:
                "Maintains peace; five permanent members hold veto power.",
            },
            {
              kind: "property",
              title: "ICJ",
              statement:
                "International Court of Justice at The Hague settles disputes between states.",
            },
            {
              kind: "definition",
              title: "NGO",
              statement:
                "Non-governmental organisation that works independently of government.",
            },
          ],
          questions: [
            q1(
              "hist10b-gov-01",
              "foundation",
              "In which year was the United Nations founded?",
              mcq(["1919", "1939", "1945", "1955"], 2),
              "1945",
              ["The UN was founded in 1945 after WWII.", "Recall the UN year."],
            ),
            q1(
              "hist10b-gov-02",
              "foundation",
              "Where is the headquarters of the United Nations?",
              mcq(["Geneva", "The Hague", "New York", "Nairobi"], 2),
              "New York",
              [
                "The UN headquarters is in New York.",
                "Recall the HQ location.",
              ],
            ),
            q1(
              "hist10b-gov-03",
              "foundation",
              "Which UN organ has five permanent members with veto power?",
              mcq(
                [
                  "The General Assembly",
                  "The Security Council",
                  "The International Court of Justice",
                  "The Trusteeship Council",
                ],
                1,
              ),
              "The Security Council",
              [
                "The Security Council's five permanent members can veto resolutions.",
                "Identify the organ.",
              ],
            ),
            q1(
              "hist10b-gov-04",
              "standard",
              "Which UN body settles legal disputes between states?",
              mcq(
                [
                  "The General Assembly",
                  "The Security Council",
                  "The International Court of Justice",
                  "UNICEF",
                ],
                3,
              ),
              "The International Court of Justice",
              [
                "The ICJ at The Hague adjudicates disputes between states.",
                "Identify the court.",
              ],
            ),
            bq({
              key: "hist10b-gov-05",
              difficulty: "standard",
              prompt: "Name two specialised agencies of the United Nations.",
              answer: text([
                "WHO and UNESCO; UNICEF and FAO",
                "WHO (health) and UNICEF (children)",
                "FAO and ILO",
              ]),
              finalAnswer: "e.g. WHO and UNICEF",
              steps: [
                ["WHO handles health.", "Name a valid agency.", "B1"],
                [
                  "UNESCO, UNICEF, FAO or ILO.",
                  "Name a second valid agency.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-gov-06",
              "foundation",
              "What is the primary role of the World Bank?",
              mcq(
                [
                  "Maintaining world peace",
                  "Providing development finance and loans to countries",
                  "Trying war criminals",
                  "Regulating sports",
                ],
                1,
              ),
              "Providing development finance and loans to countries",
              [
                "The World Bank funds development projects.",
                "Recall the Bank's role.",
              ],
            ),
            q1(
              "hist10b-gov-07",
              "foundation",
              "What does 'global governance' mean?",
              mcq(
                [
                  "One world government ruling all states",
                  "Cooperation of nations through institutions to manage shared global problems",
                  "Colonial rule over weak countries",
                  "A single country's foreign policy",
                ],
                1,
              ),
              "Cooperation of nations through institutions to manage shared global problems",
              [
                "Global governance is cooperation on shared problems, not a world government.",
                "Define global governance.",
              ],
            ),
            q1(
              "hist10b-gov-08",
              "foundation",
              "What is an NGO?",
              mcq(
                [
                  "A government department",
                  "A non-governmental organisation independent of the state",
                  "A UN army",
                  "A type of election",
                ],
                1,
              ),
              "A non-governmental organisation independent of the state",
              ["NGOs operate independently of government.", "Define NGO."],
            ),
            bq({
              key: "hist10b-gov-09",
              difficulty: "standard",
              prompt: "State two global issues that require global governance.",
              answer: text([
                "climate change and terrorism; pandemics and refugee crises",
                "poverty and human rights violations",
                "war and disease",
              ]),
              finalAnswer: "e.g. Climate change and terrorism",
              steps: [
                [
                  "Climate change needs global cooperation.",
                  "Name a valid issue.",
                  "B1",
                ],
                [
                  "Terrorism, pandemics, refugees or poverty.",
                  "Name a second valid issue.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-gov-10",
              "foundation",
              "The Sustainable Development Goals (SDGs) were adopted in which year?",
              mcq(["2000", "2005", "2015", "2020"], 2),
              "2015",
              ["The 17 SDGs were adopted in 2015.", "Recall the SDG year."],
            ),
            q1(
              "hist10b-gov-11",
              "standard",
              "What is the main focus of the World Health Organization (WHO)?",
              mcq(
                [
                  "World peace",
                  "Global public health",
                  "International trade",
                  "Education funding",
                ],
                1,
              ),
              "Global public health",
              ["WHO leads global health efforts.", "Recall WHO's focus."],
            ),
            q1(
              "hist10b-gov-12",
              "foundation",
              "What does the IMF primarily deal with?",
              mcq(
                [
                  "Health programmes",
                  "Monetary and financial stability",
                  "Children's rights",
                  "Cultural heritage",
                ],
                1,
              ),
              "Monetary and financial stability",
              [
                "The IMF promotes monetary and financial stability.",
                "Recall the IMF role.",
              ],
            ),
            q1(
              "hist10b-gov-13",
              "standard",
              "How does Kenya participate in global governance?",
              mcq(
                [
                  "It refuses all international cooperation",
                  "Through UN membership, peacekeeping contributions and hosting UN agencies",
                  "Only through trade",
                  "It is not involved",
                ],
                1,
              ),
              "Through UN membership, peacekeeping contributions and hosting UN agencies",
              [
                "Kenya contributes troops to peacekeeping and hosts UN-Habitat.",
                "Describe Kenya's participation.",
              ],
            ),
            q1(
              "hist10b-gov-14",
              "foundation",
              "Which UN agency assists refugees?",
              mcq(["UNICEF", "UNHCR", "UNESCO", "FAO"], 1),
              "UNHCR",
              [
                "UNHCR protects and assists refugees.",
                "Recall the refugee agency.",
              ],
            ),
            bq({
              key: "hist10b-gov-15",
              difficulty: "standard",
              prompt:
                "State two benefits of global governance for countries like Kenya.",
              answer: text([
                "coordinated responses to shared problems like disease and climate; access to development finance and technical assistance",
                "peace and security through UN mechanisms; aid and expertise for development",
              ]),
              finalAnswer:
                "Coordinated problem-solving and access to finance and expertise",
              steps: [
                [
                  "Shared problems get coordinated responses.",
                  "State a benefit.",
                  "B1",
                ],
                [
                  "Finance and expertise are accessible.",
                  "State a second benefit.",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "hist10b-gov-16",
              difficulty: "advanced",
              prompt: "Explain two challenges facing global governance.",
              answer: text([
                "unequal power — wealthy states dominate decisions while poorer states have little say; enforcement is weak — institutions cannot easily compel sovereign states to comply with decisions",
                "power imbalance between states and weak enforcement of institutional decisions",
              ]),
              finalAnswer:
                "Unequal power between states and weak enforcement are key challenges",
              steps: [
                [
                  "Unequal power/representation.",
                  "Explain the first challenge.",
                  "M1",
                ],
                [
                  "Weak enforcement of decisions.",
                  "Explain the second challenge.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-gov-17",
              "foundation",
              "Who are members of the UN General Assembly?",
              mcq(
                [
                  "Only the five permanent powers",
                  "All member states of the United Nations",
                  "Only African countries",
                  "Only wealthy nations",
                ],
                1,
              ),
              "All member states of the United Nations",
              [
                "Every UN member state sits in the General Assembly.",
                "Recall GA membership.",
              ],
            ),
            q1(
              "hist10b-gov-18",
              "standard",
              "What is the 'veto power' in the UN Security Council?",
              mcq(
                [
                  "The power to declare war",
                  "The power of a permanent member to block a resolution",
                  "The power to appoint the Secretary-General alone",
                  "The power to dissolve the UN",
                ],
                1,
              ),
              "The power of a permanent member to block a resolution",
              [
                "A permanent member's veto can stop any Security Council resolution.",
                "Define veto power.",
              ],
            ),
            bq({
              key: "hist10b-gov-19",
              difficulty: "advanced",
              prompt: "Discuss Kenya's role in global governance.",
              answer: text([
                "Kenya participates in the UN, AU and IGAD; it contributes troops to peacekeeping missions and hosts UN-Habitat in Nairobi, giving it influence in global urban and development policy",
                "through UN/AU membership, peacekeeping contributions and hosting UN-Habitat in Nairobi",
              ]),
              finalAnswer:
                "Kenya participates through UN/AU membership, peacekeeping and hosting UN-Habitat",
              steps: [
                [
                  "Kenya is a UN member and regional player.",
                  "State membership roles.",
                  "M1",
                ],
                [
                  "It contributes peacekeepers and hosts UN-Habitat.",
                  "State concrete contributions.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-gov-20",
              "foundation",
              "UNESCO focuses on which areas?",
              mcq(
                [
                  "Health and disease",
                  "Education, science and culture",
                  "World trade",
                  "Military defence",
                ],
                1,
              ),
              "Education, science and culture",
              [
                "UNESCO promotes education, science and culture.",
                "Recall UNESCO's focus.",
              ],
            ),
            q1(
              "hist10b-gov-21",
              "standard",
              "Where is the International Court of Justice located?",
              mcq(["New York", "Geneva", "The Hague", "Nairobi"], 2),
              "The Hague",
              [
                "The ICJ sits at The Hague in the Netherlands.",
                "Recall the ICJ location.",
              ],
            ),
            q1(
              "hist10b-gov-22",
              "advanced",
              "Explain how global governance promotes international peace.",
              text([
                "institutions like the UN provide forums for dialogue, mechanisms for conflict resolution and peacekeeping forces; shared rules and norms discourage aggression and build cooperation between states",
                "the UN provides dialogue forums, conflict resolution mechanisms and peacekeeping that prevent war",
              ]),
              "Global governance provides dialogue forums, conflict resolution and peacekeeping",
              [
                "Institutions enable dialogue, mediation and peacekeeping.",
                "Explain the peace mechanism.",
              ],
            ),
            q1(
              "hist10b-gov-23",
              "standard",
              "What did the Millennium Development Goals (MDGs) lead to?",
              mcq(
                [
                  "The end of the UN",
                  "The Sustainable Development Goals (SDGs) as their successor framework",
                  "The creation of NATO",
                  "The League of Nations",
                ],
                0,
              ),
              "The Sustainable Development Goals (SDGs) as their successor framework",
              [
                "The MDGs were succeeded by the SDGs in 2015.",
                "Recall the succession.",
              ],
            ),
            bq({
              key: "hist10b-gov-24",
              difficulty: "advanced",
              prompt:
                "Assess the effectiveness of the UN Security Council in maintaining international peace.",
              answer: text([
                "the Council has authorised peacekeeping and stopped some conflicts, but veto power by permanent members often paralyses it — e.g. Syria — so its effectiveness is limited by great-power politics",
                "mixed — it has prevented some wars and run peacekeeping, but vetoes frequently block action",
              ]),
              finalAnswer:
                "The Security Council is effective in some cases but often paralysed by veto power",
              steps: [
                [
                  "It has authorised peacekeeping and resolved some disputes.",
                  "State a strength.",
                  "M1",
                ],
                [
                  "Veto power by permanent members limits action.",
                  "State the weakness.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "hist10b-gov-25",
              difficulty: "advanced",
              prompt:
                "Discuss whether global governance undermines national sovereignty.",
              answer: text([
                "states voluntarily join institutions, so sovereignty is pooled not lost — yet critics argue that powerful states dominate decisions and enforcement pressures can constrain weaker nations' choices",
                "debate exists — cooperation pools sovereignty voluntarily, but power imbalances mean weaker states may be constrained",
              ]),
              finalAnswer:
                "Global governance pools sovereignty voluntarily, though power imbalances can constrain weaker states",
              steps: [
                [
                  "States join voluntarily, pooling rather than losing sovereignty.",
                  "Present one side.",
                  "M1",
                ],
                [
                  "Critics note power imbalances and constraints on weak states.",
                  "Present the opposing view.",
                  "A1",
                ],
              ],
            }),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "first-industrial-revolution",
          title: "The first industrial revolution",
          summary:
            "Describe the causes, key inventions and effects of the first industrial revolution (1760s-1840s) in Britain and its impact on Africa.",
          lesson: {
            objectives: [
              "Explain the causes of the first industrial revolution",
              "Describe key inventions and the factory system",
              "Analyse the effects of industrialisation on Europe and Africa",
            ],
            explanation: [
              "The first industrial revolution began in Britain in the 1760s and lasted until about 1840. It transformed how goods were produced — from handcrafts in homes to machine production in factories. Its causes included the agricultural revolution (more food, more workers), accumulated capital from trade and colonies, abundant coal and iron, a growing population, and innovations like the steam engine.",
              "Key inventions drove the change: James Watt's improved steam engine powered machinery; Richard Arkwright's water frame and Edmund Cartwright's power loom mechanised textile production; James Hargreaves' spinning jenny multiplied yarn output; and George Stephenson's steam locomotive revolutionised transport. The factory system concentrated workers and machines in one place, enabling mass production.",
              "Industrialisation transformed Europe: cities grew rapidly (urbanisation), new social classes emerged, and living conditions for workers were often poor — long hours, child labour and unsafe factories. For Africa, the revolution had a darker impact: European industries demanded raw materials (cotton, rubber, palm oil, minerals), which fuelled the slave trade and later colonisation. Africa's own industries were destroyed or suppressed, creating economic dependence that persists today.",
            ],
            keyFacts: [
              {
                title: "When and where",
                statement:
                  "Britain, 1760s-1840s — handcrafts replaced by factory production.",
              },
              {
                title: "Key inventions",
                statement:
                  "Steam engine (Watt), spinning jenny (Hargreaves), power loom, locomotive (Stephenson).",
              },
              {
                title: "Factory system",
                statement:
                  "Production concentrated in factories using machines and wage labour.",
              },
              {
                title: "Effect on Africa",
                statement:
                  "Demand for raw materials fuelled slave trade and colonisation.",
              },
            ],
            workedExample: {
              problem:
                "Why did the industrial revolution lead to increased European interest in Africa?",
              steps: [
                "Factories needed raw materials like cotton, rubber and minerals.",
                "Africa was seen as a source of these resources and markets, driving trade and colonisation.",
              ],
              answer:
                "Industrial demand for African raw materials and markets fuelled colonisation",
            },
            commonMistakes: [
              "Thinking the industrial revolution happened everywhere at once — it began in Britain",
              "Confusing causes and effects — inventions were both causes and results of change",
              "Believing industrialisation only benefited workers — conditions were often harsh",
              "Ignoring the African dimension — demand for raw materials drove the slave trade and colonisation",
            ],
            realLifeLink:
              "The smartphones and machines we use today descend from the steam engine and factory system — but so does the global inequality between industrialised nations and resource-supplying countries like Kenya.",
            diagrams: [
              flow(
                "Causes, inventions and effects of the industrial revolution",
                [
                  [
                    "Causes",
                    "Agricultural revolution, capital, coal and iron, colonies.",
                  ],
                  [
                    "Inventions",
                    "Steam engine, spinning jenny, power loom, locomotive.",
                  ],
                  [
                    "Factory system",
                    "Machines and wage labour concentrated in factories.",
                  ],
                  [
                    "European effects",
                    "Urbanisation, new classes, mass production, harsh conditions.",
                  ],
                  [
                    "African effects",
                    "Demand for raw materials; slave trade; colonisation.",
                  ],
                ],
                {
                  caption:
                    "How the first industrial revolution changed the world",
                },
              ),
            ],
          },
          principles: [
            {
              kind: "convention",
              title: "First industrial revolution",
              statement:
                "Britain, 1760s-1840s: machine production in factories.",
            },
            {
              kind: "definition",
              title: "Factory system",
              statement:
                "Production concentrated in factories using machines and wage labour.",
            },
            {
              kind: "definition",
              title: "Urbanisation",
              statement:
                "The growth of towns and cities as people move from rural areas.",
            },
            {
              kind: "property",
              title: "Raw materials",
              statement:
                "Industrial factories needed African cotton, rubber, palm oil and minerals.",
            },
          ],
          questions: [
            q1(
              "hist10b-ind-01",
              "foundation",
              "Where did the first industrial revolution begin?",
              mcq(["France", "Britain", "USA", "Germany"], 1),
              "Britain",
              [
                "The industrial revolution began in Britain in the 1760s.",
                "Recall the birthplace.",
              ],
            ),
            q1(
              "hist10b-ind-02",
              "foundation",
              "During which period did the first industrial revolution take place?",
              mcq(
                ["1500s-1600s", "1760s-1840s", "1900s-1920s", "1950s-1970s"],
                1,
              ),
              "1760s-1840s",
              [
                "The first industrial revolution ran from the 1760s to about 1840.",
                "Recall the period.",
              ],
            ),
            q1(
              "hist10b-ind-03",
              "foundation",
              "Which inventor is credited with improving the steam engine?",
              mcq(["James Watt", "Isaac Newton", "Galileo", "Edison"], 0),
              "James Watt",
              ["James Watt improved the steam engine.", "Recall the inventor."],
            ),
            q1(
              "hist10b-ind-04",
              "foundation",
              "Who invented the spinning jenny?",
              mcq(
                [
                  "Edmund Cartwright",
                  "Richard Arkwright",
                  "James Hargreaves",
                  "George Stephenson",
                ],
                2,
              ),
              "James Hargreaves",
              [
                "Hargreaves invented the spinning jenny.",
                "Recall the inventor.",
              ],
            ),
            bq({
              key: "hist10b-ind-05",
              difficulty: "standard",
              prompt: "State two causes of the first industrial revolution.",
              answer: text([
                "the agricultural revolution and accumulation of capital; abundant coal and iron resources",
                "growing population and colonies providing raw materials and markets",
              ]),
              finalAnswer:
                "e.g. The agricultural revolution and available coal and iron",
              steps: [
                [
                  "Agricultural revolution freed workers and capital.",
                  "State a valid cause.",
                  "B1",
                ],
                [
                  "Coal, iron, colonies or population growth.",
                  "State a second valid cause.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-ind-06",
              "standard",
              "What is the factory system?",
              mcq(
                [
                  "Workers making goods at home",
                  "Production concentrated in factories using machines and wage labour",
                  "Farming on large estates",
                  "Trading between cities",
                ],
                1,
              ),
              "Production concentrated in factories using machines and wage labour",
              [
                "The factory system centralised machine production.",
                "Define the factory system.",
              ],
            ),
            q1(
              "hist10b-ind-07",
              "advanced",
              "How did the industrial revolution affect Africa?",
              mcq(
                [
                  "It helped Africa industrialise equally",
                  "European demand for African raw materials fuelled the slave trade and later colonisation",
                  "It ended all African trade",
                  "It had no effect on Africa",
                ],
                1,
              ),
              "European demand for African raw materials fuelled the slave trade and later colonisation",
              [
                "Industrial demand for raw materials drove exploitation of Africa.",
                "Explain the African impact.",
              ],
            ),
            q1(
              "hist10b-ind-08",
              "standard",
              "What does urbanisation mean?",
              mcq(
                [
                  "Moving from cities to villages",
                  "Growth of towns and cities as people migrate from rural areas",
                  "Building new farms",
                  "Inventing machines",
                ],
                1,
              ),
              "Growth of towns and cities as people migrate from rural areas",
              [
                "Urbanisation is the rapid growth of cities.",
                "Define urbanisation.",
              ],
            ),
            bq({
              key: "hist10b-ind-09",
              difficulty: "standard",
              prompt:
                "State two positive effects of the industrial revolution in Europe.",
              answer: text([
                "mass production made goods cheaper and more available; new transport like railways boosted trade",
                "economic growth, new inventions and improved living standards for some",
              ]),
              finalAnswer:
                "Mass production and improved transport boosted Europe's economy",
              steps: [
                [
                  "Mass production lowered costs.",
                  "State a positive effect.",
                  "B1",
                ],
                [
                  "Transport/trade or economic growth.",
                  "State a second valid effect.",
                  "B1",
                ],
              ],
            }),
            q1(
              "hist10b-ind-10",
              "foundation",
              "Who built the famous steam locomotive 'Rocket'?",
              mcq(
                [
                  "James Watt",
                  "George Stephenson",
                  "Richard Arkwright",
                  "Samuel Morse",
                ],
                1,
              ),
              "George Stephenson",
              [
                "Stephenson's locomotive revolutionised transport.",
                "Recall the engineer.",
              ],
            ),
            q1(
              "hist10b-ind-11",
              "standard",
              "What was a major negative social effect of industrialisation?",
              mcq(
                [
                  "Everyone became wealthy",
                  "Poor working and living conditions in factories and cities",
                  "Farms increased",
                  "Trade disappeared",
                ],
                1,
              ),
              "Poor working and living conditions in factories and cities",
              [
                "Workers faced long hours, child labour and unsafe conditions.",
                "Identify the social cost.",
              ],
            ),
            q1(
              "hist10b-ind-12",
              "foundation",
              "Which industry was transformed first by machines?",
              mcq(["Steel", "Textiles", "Chemicals", "Electronics"], 1),
              "Textiles",
              [
                "The textile industry led the industrial revolution.",
                "Recall the first industry.",
              ],
            ),
            q1(
              "hist10b-ind-13",
              "standard",
              "Why did colonial powers want African resources after industrialisation?",
              mcq(
                [
                  "To help African farmers",
                  "To supply factories with raw materials for mass production",
                  "To spread technology",
                  "To reduce European populations",
                ],
                1,
              ),
              "To supply factories with raw materials for mass production",
              [
                "Factories needed African cotton, rubber, palm oil and minerals.",
                "Explain the resource motive.",
              ],
            ),
            bq({
              key: "hist10b-ind-14",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which the industrial revolution affected Africa.",
              answer: text([
                "demand for raw materials intensified the slave trade and resource extraction; suppression of African industries and later colonisation created economic dependence",
                "European demand for African raw materials drove exploitation, while African industries were suppressed creating dependence",
              ]),
              finalAnswer:
                "Raw material demand fuelled exploitation; African industries were suppressed",
              steps: [
                [
                  "Demand for raw materials drove exploitation.",
                  "Explain the resource effect.",
                  "M1",
                ],
                [
                  "Colonial suppression created dependence.",
                  "Explain the structural effect.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-ind-15",
              "foundation",
              "What does 'mass production' mean?",
              mcq(
                [
                  "Making one item at a time",
                  "Producing goods in large quantities using machines",
                  "Farming by hand",
                  "Trading single goods",
                ],
                1,
              ),
              "Producing goods in large quantities using machines",
              [
                "Mass production means large-scale machine-made output.",
                "Define mass production.",
              ],
            ),
            q1(
              "hist10b-ind-16",
              "standard",
              "How did the industrial revolution spread beyond Britain?",
              mcq(
                [
                  "It stayed only in Britain",
                  "It spread to other European countries and then to other continents",
                  "It was banned abroad",
                  "It spread only to Africa",
                ],
                1,
              ),
              "It spread to other European countries and then to other continents",
              [
                "Industrialisation spread from Britain to Europe and beyond.",
                "Describe the spread.",
              ],
            ),
            q1(
              "hist10b-ind-17",
              "standard",
              "What was the 'enclosure movement' related to?",
              mcq(
                [
                  "Building factories",
                  "Fencing off common land for private farming",
                  "Inventing the steam engine",
                  "Colonising Africa",
                ],
                2,
              ),
              "Fencing off common land for private farming",
              [
                "Enclosures turned common land into private farms, pushing workers to cities.",
                "Explain the enclosure movement.",
              ],
            ),
            bq({
              key: "hist10b-ind-18",
              difficulty: "standard",
              prompt: "Name two inventions of the first industrial revolution.",
              answer: text([
                "the steam engine and the spinning jenny",
                "the power loom and the steam locomotive",
                "the steam engine and the locomotive",
              ]),
              finalAnswer: "e.g. The steam engine and the spinning jenny",
              steps: [
                [
                  "Steam engine or spinning jenny.",
                  "Name a valid invention.",
                  "B1",
                ],
                [
                  "Power loom or locomotive or water frame.",
                  "Name a second valid invention.",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "hist10b-ind-19",
              difficulty: "advanced",
              prompt:
                "Discuss two social effects of urbanisation during the industrial revolution.",
              answer: text([
                "overcrowded, unsanitary cities with disease and poor housing; new social classes — factory owners and industrial workers — with growing inequality between them",
                "overcrowding, disease and poor housing alongside new class divisions and inequality",
              ]),
              finalAnswer:
                "Overcrowding and disease plus new class divisions characterised industrial cities",
              steps: [
                [
                  "Overcrowding and poor living conditions.",
                  "Explain a living-condition effect.",
                  "M1",
                ],
                [
                  "New social classes and inequality emerged.",
                  "Explain a class effect.",
                  "A1",
                ],
              ],
            }),
            q1(
              "hist10b-ind-20",
              "foundation",
              "Which two natural resources were crucial to early industry?",
              mcq(
                [
                  "Gold and diamonds",
                  "Coal and iron",
                  "Oil and gas",
                  "Timber and stone",
                ],
                1,
              ),
              "Coal and iron",
              [
                "Coal powered steam engines; iron built machines.",
                "Recall the key resources.",
              ],
            ),
            q1(
              "hist10b-ind-21",
              "standard",
              "Why did child labour increase during industrialisation?",
              mcq(
                [
                  "Children preferred factory work",
                  "Factories hired cheap child labour for simple tasks in long hours",
                  "Schools were abolished",
                  "Parents refused to work",
                ],
                1,
              ),
              "Factories hired cheap child labour for simple tasks in long hours",
              [
                "Child labour was cheap and abundant in factories.",
                "Explain child labour.",
              ],
            ),
            q1(
              "hist10b-ind-22",
              "advanced",
              "Explain the link between the industrial revolution and the colonisation of Africa.",
              text([
                "industrial Europe needed African raw materials and captive markets; competition for resources, the search for coaling stations and strategic advantage drove the Scramble for Africa and colonial rule",
                "demand for African raw materials and markets, plus strategic competition, drove the Scramble for Africa",
              ]),
              "Industrial demand for African resources and markets drove colonisation",
              [
                "Resource and market demand motivated colonial expansion.",
                "Explain the causal link.",
              ],
            ),
            q1(
              "hist10b-ind-23",
              "standard",
              "Which of the following was NOT a feature of the first industrial revolution?",
              mcq(
                [
                  "Steam power",
                  "Factory production",
                  "Widespread electricity grids",
                  "Coal as a key fuel",
                ],
                2,
              ),
              "Widespread electricity grids",
              [
                "Electricity became widespread only in the second industrial revolution.",
                "Identify the anachronism.",
              ],
            ),
            bq({
              key: "hist10b-ind-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the long-term effects of the industrial revolution on Africa's economies.",
              answer: text([
                "the revolution created demand for African raw materials that enriched Europe while Africa's own manufacturing was suppressed through colonial policy — establishing patterns of resource export and economic dependence visible today",
                "it entrenched Africa as a raw-material supplier and stunted local industry, creating lasting dependence",
              ]),
              finalAnswer:
                "Industrial demand entrenched Africa as a raw-material supplier and created lasting economic dependence",
              steps: [
                [
                  "European factories profited from African resources.",
                  "Explain the resource-extraction effect.",
                  "M1",
                ],
                [
                  "Suppressed African industry created lasting dependence.",
                  "Explain the structural legacy.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "hist10b-ind-25",
              difficulty: "advanced",
              prompt:
                "Discuss how the industrial revolution changed the daily lives of ordinary workers.",
              answer: text([
                "workers moved from flexible rural and craft work to regimented factory shifts with long hours, low wages, child labour and unsafe conditions; yet factory wages and urban amenities slowly improved living standards for some over time",
              ]),
              finalAnswer:
                "Factory work brought regimentation, long hours and hardship, though some living standards slowly improved",
              steps: [
                [
                  "Work became regimented with long hours and low pay.",
                  "Describe the hardship.",
                  "M1",
                ],
                [
                  "Conditions were unsafe with child labour; some gains came later.",
                  "Describe the balance.",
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
