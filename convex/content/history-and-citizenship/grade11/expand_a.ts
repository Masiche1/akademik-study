import type { StrandSeed } from "../../types.ts";
import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";

/* KICD Grade 11 History & Citizenship — expansion strand A.
 * Covers gaps not addressed by content.ts, african_history.ts and world_history.ts:
 * decolonisation and independence struggles in depth, the Cold War in depth,
 * the post-Cold War world and globalisation, Kenyan constitutionalism and
 * devolution, and regional integration in Africa. */

const independenceTable = table(
  ["Country", "Colonial power", "Year independent"],
  [
    ["Ghana", "Britain", "1957"],
    ["Algeria", "France", "1962"],
    ["Kenya", "Britain", "1963"],
    ["Zimbabwe", "Britain/Rhodesia", "1980"],
  ],
  "Selected African independence dates",
);

const coldWarTable = table(
  ["Area", "Examples"],
  [
    ["Proxy wars", "Korea, Vietnam, Angola, Ethiopia-Somalia"],
    ["Space Race", "Sputnik 1957, first Moon landing 1969"],
    ["Arms race", "Nuclear weapons buildup by USA and USSR"],
    ["Non-alignment", "Bandung Conference 1955, NAM"],
  ],
  "Areas of Cold War rivalry",
);

const orgTable = table(
  ["Body", "Region", "Main aim"],
  [
    ["African Union", "Whole of Africa", "Political and economic integration"],
    ["EAC", "East Africa", "Customs union and common market"],
    ["ECOWAS", "West Africa", "Economic community and free movement"],
    ["COMESA", "Eastern and Southern Africa", "Free trade area"],
    ["IGAD", "Horn of Africa", "Development and peace"],
  ],
  "Regional integration bodies in Africa",
);

const devolutionFlow = flow(
  "Path to devolution in Kenya",
  [
    ["Colonial centralisation", "Power concentrated in Nairobi under British rule"],
    ["Post-independence central state", "Kenya inherited a unitary, centralised system"],
    ["Calls for reform", "Marginalised regions demanded equity and participation"],
    ["2010 Constitution", "Devolution created 47 county governments"],
    ["County governments", "Transfer of functions, budgets and services"],
  ],
  { caption: "How devolution developed in Kenya" },
);

export const history11ExpandA: StrandSeed = {
  slug: "decolonisation-cold-war-and-integration",
  title: "Decolonisation, Cold War and Integration",
  subStrands: [
    {
      slug: "decolonisation-and-independence",
      title: "Decolonisation and Independence Struggles",
      description:
        "Examine the process of decolonisation, African independence movements and their methods.",
      concepts: [
        makeConcept({
          slug: "decolonisation-process",
          title: "The decolonisation process",
          summary:
            "Explain why and how African colonies gained independence after the Second World War.",
          lesson: {
            objectives: [
              "Define decolonisation and explain its causes",
              "Describe the 'Year of Africa' and key independence dates",
              "Analyse the effects of decolonisation on African states",
            ],
            explanation: [
              "Decolonisation is the process by which colonies gained political independence from European powers. It accelerated after World War II because the war weakened European economies and destroyed the myth of European superiority. The Atlantic Charter (1941) and the founding of the United Nations in 1945 also promoted self-determination.",
              "African nationalism grew through educated elites, trade unions, the press and Pan-African congresses such as Manchester 1945. The Bandung Conference of 1955 united Asian and African nations against colonialism and racism, strengthening the demand for independence.",
              "1960 became known as the 'Year of Africa' because seventeen African nations gained independence that year, including Nigeria, Senegal and Congo. Ghana had led the way in 1957 under Kwame Nkrumah, becoming the first sub-Saharan African country to gain independence.",
              "Independence came peacefully in some countries (Ghana, Tanganyika) and through armed struggle in others (Algeria, Kenya, Angola). After independence, new challenges emerged: weak economies, ethnic divisions from colonial borders and neo-colonial economic dependence.",
            ],
            keyFacts: [
              {
                title: "Decolonisation",
                statement:
                  "The process by which colonies gained political independence.",
              },
              {
                title: "Year of Africa",
                statement: "1960 — seventeen African nations gained independence.",
              },
              {
                title: "Bandung Conference",
                statement:
                  "1955 meeting of Asian and African nations against colonialism.",
              },
              {
                title: "Ghana",
                statement: "First sub-Saharan African nation independent (1957).",
              },
            ],
            workedExample: {
              problem:
                "Explain two reasons why World War II accelerated decolonisation in Africa.",
              steps: [
                "European powers were economically and militarily weakened by the war.",
                "Colonial subjects had contributed to the war effort, strengthening demands for self-rule.",
              ],
              answer:
                "Europe was weakened and colonial peoples had fought for freedom, making continued colonial rule unsustainable",
            },
            commonMistakes: [
              "Thinking all colonies gained independence peacefully — many required armed struggle",
              "Believing decolonisation ended exploitation — neo-colonial economic ties remained",
              "Confusing 1957 (Ghana) with 1960 (Year of Africa)",
            ],
            realLifeLink:
              "Kenya celebrates Jamhuri Day on 12 December each year to mark the attainment of full sovereignty in 1963.",
            diagrams: [independenceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Decolonisation",
              statement:
                "The process by which colonies gained political independence from European powers.",
            },
            {
              kind: "principle",
              title: "Causes",
              statement:
                "WWII weakened Europe, nationalism grew, UN promoted self-determination.",
            },
            {
              kind: "principle",
              title: "Consequences",
              statement:
                "New states faced weak economies, ethnic divisions and neo-colonial dependence.",
            },
          ],
          questions: [
            q1(
              "hist11a-decol-01",
              "foundation",
              "Decolonisation refers to:",
              mcq(
                [
                  "Europe colonising Africa again",
                  "Colonies gaining political independence from European powers",
                  "Moving colonies to new borders",
                  "The end of the slave trade",
                ],
                1,
              ),
              "Colonies gaining political independence from European powers",
              ["Recall the definition.", "Independence, not re-colonisation."],
            ),
            q1(
              "hist11a-decol-02",
              "foundation",
              "The 'Year of Africa' refers to:",
              mcq(
                [
                  "1957, when Ghana became independent",
                  "1960, when seventeen African nations gained independence",
                  "1963, when Kenya became independent",
                  "1994, when South Africa held elections",
                ],
                1,
              ),
              "1960, when seventeen African nations gained independence",
              ["Recall the term.", "1960 saw a wave of independence."],
            ),
            q1(
              "hist11a-decol-03",
              "foundation",
              "Which African country was the first sub-Saharan nation to gain independence?",
              mcq(["Nigeria", "Ghana", "Kenya", "Algeria"], 1),
              "Ghana",
              ["Ghana gained independence in 1957 under Nkrumah."],
              independenceTable,
            ),
            q1(
              "hist11a-decol-04",
              "foundation",
              "Pan-Africanism is best described as:",
              mcq(
                [
                  "Loyalty to one African country only",
                  "Solidarity and unity among all African peoples",
                  "A European political party",
                  "The trade union movement in Africa",
                ],
                1,
              ),
              "Solidarity and unity among all African peoples",
              ["Pan-Africanism = African unity and solidarity."],
            ),
            q1(
              "hist11a-decol-05",
              "foundation",
              "The Bandung Conference of 1955 was significant because it:",
              mcq(
                [
                  "Created the United Nations",
                  "United Asian and African nations against colonialism and racism",
                  "Ended World War II",
                  "Founded the African Union",
                ],
                1,
              ),
              "United Asian and African nations against colonialism and racism",
              ["Bandung 1955 strengthened anti-colonial solidarity."],
            ),
            q1(
              "hist11a-decol-06",
              "foundation",
              "World War II accelerated decolonisation mainly because:",
              mcq(
                [
                  "Africa defeated the European powers in battle",
                  "European powers were economically and militarily weakened",
                  "The UN banned all colonies immediately",
                  "African armies were better equipped",
                ],
                1,
              ),
              "European powers were economically and militarily weakened",
              ["The war drained Europe and exposed colonial weaknesses."],
            ),
            q1(
              "hist11a-decol-07",
              "foundation",
              "In Algeria, independence from France was achieved mainly through:",
              mcq(
                [
                  "Peaceful negotiations only",
                  "An armed struggle by the FLN",
                  "A referendum ordered by Britain",
                  "Economic sanctions alone",
                ],
                1,
              ),
              "An armed struggle by the FLN",
              ["Algeria's war of independence 1954–1962 was armed."],
            ),
            q1(
              "hist11a-decol-08",
              "foundation",
              "Kenya was colonised by:",
              mcq(["France", "Germany", "Britain", "Portugal"], 2),
              "Britain",
              ["Kenya was a British colony from 1895/1920."],
            ),
            q1(
              "hist11a-decol-09",
              "standard",
              "Give two reasons why decolonisation accelerated after World War II.",
              text([
                "European powers were economically and militarily weakened by the war; African nationalism grew through elites, unions and the press; the UN promoted self-determination",
                "weakened Europe and rising nationalism",
              ]),
              "Weakened European powers and rising African nationalism",
              [
                "Identify one cause.",
                "Give a second cause such as UN support or colonial war service.",
              ],
            ),
            q1(
              "hist11a-decol-10",
              "standard",
              "Explain the significance of the 'Year of Africa' (1960).",
              text([
                "seventeen African nations gained independence in 1960, showing the rapid collapse of colonial rule",
                "seventeen countries became independent in one year",
              ]),
              "Seventeen African nations gained independence, showing the rapid collapse of colonial rule",
              ["State the number.", "Explain what it symbolised."],
            ),
            q1(
              "hist11a-decol-11",
              "standard",
              "Give one example of a peaceful and one example of an armed struggle for independence.",
              text([
                "peaceful: Ghana or Tanganyika; armed: Algeria or Kenya (Mau Mau)",
                "Ghana peaceful; Algeria armed",
              ]),
              "Peaceful e.g. Ghana; armed e.g. Algeria or Kenya",
              [
                "Name a peaceful case.",
                "Name an armed case such as Algeria or Mau Mau Kenya.",
              ],
            ),
            q1(
              "hist11a-decol-12",
              "standard",
              "Explain how the United Nations contributed to decolonisation.",
              text([
                "the UN promoted self-determination and supported independence movements, giving colonial issues international legitimacy",
                "UN promoted self-determination of peoples",
              ]),
              "The UN promoted self-determination and gave independence movements international support",
              [
                "Identify the UN principle.",
                "Explain the effect on colonial issues.",
              ],
            ),
            q1(
              "hist11a-decol-13",
              "standard",
              "Name two African nationalist leaders and the countries they led to independence.",
              text([
                "Kwame Nkrumah — Ghana; Jomo Kenyatta — Kenya; Julius Nyerere — Tanzania; Ahmed Ben Bella — Algeria",
                "Nkrumah Ghana, Kenyatta Kenya",
              ]),
              "e.g. Nkrumah (Ghana) and Kenyatta (Kenya)",
              [
                "Name leader one with country.",
                "Name leader two with country.",
              ],
            ),
            q1(
              "hist11a-decol-14",
              "standard",
              "Give two economic problems faced by newly independent African states.",
              text([
                "dependence on export of raw materials; neo-colonial economic control by former powers; lack of industrialisation and infrastructure",
                "raw material dependence and neo-colonial control",
              ]),
              "Dependence on raw material exports and neo-colonial economic control",
              [
                "Give one economic problem.",
                "Give a second such as lack of industry.",
              ],
            ),
            q1(
              "hist11a-decol-15",
              "standard",
              "Explain what is meant by neo-colonialism after independence.",
              text([
                "neo-colonialism is continued economic and political control by former colonial powers through trade, aid and multinational companies after formal independence",
                "economic control by former colonial powers after independence",
              ]),
              "Continued economic control by former colonial powers after formal independence",
              [
                "Define the term.",
                "Note that control continued after independence.",
              ],
            ),
            q1(
              "hist11a-decol-16",
              "standard",
              "Describe Kenya's path to independence up to 1963.",
              text([
                "Kenya had the Mau Mau uprising (1952–60), the Lancaster House constitutional conferences and Kenyatta's release, leading to independence on 12 December 1963",
                "Mau Mau, Lancaster House, independence December 1963",
              ]),
              "Mau Mau uprising, Lancaster House talks, independence on 12 December 1963",
              [
                "Mention the armed struggle.",
                "Mention negotiations and the 1963 date.",
              ],
            ),
            bq({
              key: "hist11a-decol-17",
              difficulty: "standard",
              prompt:
                "State two challenges faced by African states after gaining independence.",
              answer: text([
                "weak economies dependent on raw materials; ethnic divisions and weak institutions; neo-colonial economic control",
                "economic weakness and ethnic/political instability",
              ]),
              finalAnswer:
                "Weak economies dependent on raw materials and ethnic divisions from colonial borders",
              steps: [
                ["Challenge 1: economic dependence on raw material exports.", "Award 1 mark.", "A1"],
                ["Challenge 2: ethnic divisions or weak institutions or neo-colonial control.", "Award 1 mark.", "A1"],
              ],
              notes: ["Accept any two valid challenges."],
            }),
            q1(
              "hist11a-decol-18",
              "standard",
              "Evaluate the view that decolonisation did not end colonial exploitation in Africa.",
              text([
                "political independence was gained but economic structures remained — raw material exports, foreign companies and aid dependence kept former powers influential; neo-colonialism persisted",
                "political freedom gained but economic dependence remained",
              ]),
              "Political independence was achieved but economic dependence on former powers continued as neo-colonialism",
              [
                "Acknowledge political independence.",
                "Explain continued economic control.",
              ],
            ),
            q1(
              "hist11a-decol-19",
              "foundation",
              "Explain how the artificial borders created at the Berlin Conference affected post-independence Africa.",
              text([
                "borders divided ethnic groups and combined rival communities in one state, creating ethnic tensions and conflicts after independence",
                "divided ethnic groups causing post-independence conflicts",
              ]),
              "Arbitrary borders divided ethnic groups and combined rivals, fuelling post-independence conflicts",
              [
                "Link borders to ethnic division.",
                "Link to later conflicts.",
              ],
            ),
            q1(
              "hist11a-decol-20",
              "foundation",
              "Discuss the role of educated African elites in the independence movements.",
              text([
                "educated elites formed nationalist parties, wrote newspapers, organised unions and articulated demands for self-rule; leaders like Nkrumah and Kenyatta led movements",
                "elites organised parties, press and unions",
              ]),
              "Educated elites formed parties, press and unions that drove nationalist demands for independence",
              [
                "Identify who the elites were.",
                "Explain their organisational role.",
              ],
            ),
            q1(
              "hist11a-decol-21",
              "foundation",
              "Explain how the Cold War affected decolonisation in Africa.",
              text([
                "both USA and USSR courted newly independent states with aid and support, sometimes backing rival liberation movements, turning some African conflicts into proxy struggles",
                "superpowers supported rival African movements",
              ]),
              "USA and USSR competed for influence, sometimes backing rival liberation movements",
              [
                "Identify superpower rivalry.",
                "Give an African example of proxy support.",
              ],
            ),
            bq({
              key: "hist11a-decol-22",
              difficulty: "advanced",
              prompt:
                "To what extent was decolonisation a success for African countries? Discuss two gains and two problems.",
              answer: text([
                "gains: political independence and self-governance; problems: weak economies, ethnic divisions and neo-colonial dependence",
                "gained independence but faced economic and ethnic problems",
              ]),
              finalAnswer:
                "Decolonisation succeeded politically but left economic and social challenges",
              steps: [
                ["Gain 1: political independence and self-governance.", "Award 1 mark.", "A1"],
                ["Problem: weak economies dependent on raw materials and neo-colonial control.", "Award 1 mark.", "A1"],
                ["Problem: ethnic divisions inherited from colonial borders.", "Award 1 mark.", "A1"],
                ["Balanced judgement linking gains to problems.", "Award 1 mark.", "A1"],
              ],
              notes: ["Award marks for two valid gains and two valid problems plus judgement."],
            }),
            q1(
              "hist11a-decol-23",
              "standard",
              "Why did some African countries achieve independence peacefully while others needed armed struggle?",
              text([
                "where colonial powers negotiated or faced strong political movements independence came peacefully (Ghana); where powers resisted or settler communities were entrenched, armed struggle was needed (Algeria, Kenya, Zimbabwe)",
                "colonial willingness to negotiate determined the method",
              ]),
              "It depended on whether colonial powers were willing to negotiate or resisted",
              [
                "Give a peaceful example.",
                "Give an armed example and explain resistance.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "independence-struggles",
          title: "African independence struggles",
          summary:
            "Compare the methods and leaders of African liberation movements across the continent.",
          lesson: {
            objectives: [
              "Describe the methods used by independence movements",
              "Compare struggles in different African countries",
              "Assess the impact of armed and peaceful struggles",
            ],
            explanation: [
              "Independence movements used diverse methods: political parties and constitutional negotiations (Ghana's CPP under Nkrumah), civil disobedience and strikes, trade union action, and armed struggle where colonial powers refused to negotiate.",
              "In Kenya, the struggle combined political organisation (Kenya African Union) with the armed Mau Mau uprising (1952–60). In Algeria, the FLN fought a brutal war against France (1954–62). In southern Africa, Zimbabwe's nationalists fought the white minority Rhodesian regime until independence in 1980.",
              "Armed struggles often involved guerrilla warfare, civilian suffering and heavy casualties, but were sometimes the only way to dislodge entrenched colonial or settler rule. Peaceful struggles relied on international pressure, economic disruption and moral persuasion.",
              "Women played important roles in liberation movements — as combatants, couriers and organisers — though their contributions were often under-recognised after independence.",
            ],
            keyFacts: [
              {
                title: "CPP",
                statement: "Convention People's Party — Nkrumah's Ghana movement.",
              },
              {
                title: "Mau Mau",
                statement:
                  "Armed uprising in Kenya 1952–1960 against British rule.",
              },
              {
                title: "FLN",
                statement:
                  "National Liberation Front — Algeria's armed struggle against France.",
              },
              {
                title: "ZANU/ZAPU",
                statement: "Zimbabwean liberation movements.",
              },
            ],
            workedExample: {
              problem:
                "Compare the independence struggles of Ghana and Kenya.",
              steps: [
                "Ghana: mainly political — CPP party, positive action, negotiations → independence 1957.",
                "Kenya: political plus armed — KAU and Mau Mau uprising → independence 1963.",
              ],
              answer:
                "Ghana relied mainly on political organisation while Kenya combined politics with armed struggle",
            },
            commonMistakes: [
              "Thinking armed struggle was the only method — many used political and peaceful means",
              "Believing liberation movements were unified — there were often rival factions",
              "Forgetting that colonial powers often used harsh repression",
            ],
            realLifeLink:
              "The Mashujaa Day holiday (20 October) honours Kenyan freedom fighters including Dedan Kimathi of the Mau Mau.",
            diagrams: [independenceTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Methods",
              statement:
                "Political parties, strikes, civil disobedience and armed struggle.",
            },
            {
              kind: "definition",
              title: "Guerrilla warfare",
              statement:
                "Irregular warfare by small groups against a stronger force.",
            },
            {
              kind: "principle",
              title: "Colonial response",
              statement:
                "Repression, divide-and-rule and divide between moderate and radical nationalists.",
            },
          ],
          questions: [
            q1(
              "hist11a-strug-01",
              "foundation",
              "Kwame Nkrumah led which country to independence?",
              mcq(["Kenya", "Ghana", "Nigeria", "Tanzania"], 1),
              "Ghana",
              ["Nkrumah led Ghana's CPP to independence in 1957."],
            ),
            q1(
              "hist11a-strug-02",
              "foundation",
              "The Mau Mau uprising took place in:",
              mcq(["Algeria", "Kenya", "Zimbabwe", "Angola"], 1),
              "Kenya",
              ["Mau Mau was Kenya's armed struggle, 1952–1960."],
            ),
            q1(
              "hist11a-strug-03",
              "foundation",
              "The FLN fought for independence from:",
              mcq(["Britain", "France", "Portugal", "Belgium"], 1),
              "France",
              ["Algeria fought France 1954–1962."],
            ),
            q1(
              "hist11a-strug-04",
              "foundation",
              "Zimbabwe gained independence in 1980 after struggle against:",
              mcq(
                [
                  "British direct rule",
                  "The white minority Rhodesian regime",
                  "Portuguese colonialism",
                  "French colonialism",
                ],
                1,
              ),
              "The white minority Rhodesian regime",
              ["Rhodesia was ruled by a white minority until 1980."],
            ),
            q1(
              "hist11a-strug-05",
              "foundation",
              "Julius Nyerere led which country to independence and later promoted Ujamaa?",
              mcq(["Kenya", "Ghana", "Tanzania", "Uganda"], 2),
              "Tanzania",
              ["Nyerere led Tanganyika/Tanzania."],
            ),
            q1(
              "hist11a-strug-06",
              "foundation",
              "Patrice Lumumba was a nationalist leader in:",
              mcq(["Congo", "Angola", "Mozambique", "Sudan"], 0),
              "Congo",
              ["Lumumba was Congo's first elected prime minister."],
            ),
            q1(
              "hist11a-strug-07",
              "foundation",
              "Guerrilla warfare involves:",
              mcq(
                [
                  "Large conventional armies",
                  "Small irregular groups using ambush and mobility",
                  "Naval battles only",
                  "Diplomatic negotiations",
                ],
                1,
              ),
              "Small irregular groups using ambush and mobility",
              ["Guerrilla warfare = irregular, mobile tactics."],
            ),
            q1(
              "hist11a-strug-08",
              "foundation",
              "Positive action, used by Nkrumah in Ghana, meant:",
              mcq(
                [
                  "Armed rebellion",
                  "Non-violent mass action — strikes, boycotts and civil disobedience",
                  "Seeking foreign military help",
                  "Negotiating with colonial governors",
                ],
                1,
              ),
              "Non-violent mass action — strikes, boycotts and civil disobedience",
              ["Positive action = non-violent mass resistance."],
            ),
            q1(
              "hist11a-strug-09",
              "standard",
              "Give two methods used by African independence movements.",
              text([
                "political parties and constitutional negotiations; armed struggle; strikes, boycotts and civil disobedience; trade union action",
                "political organisation and armed struggle",
              ]),
              "Political organisation and armed struggle (also strikes/boycotts)",
              [
                "Name method one.",
                "Name method two.",
              ],
            ),
            q1(
              "hist11a-strug-10",
              "standard",
              "Explain why armed struggle was sometimes necessary for independence.",
              text([
                "some colonial powers refused to negotiate and settler communities resisted majority rule, so armed struggle was the only way to force change",
                "when colonial powers refused negotiations, armed struggle was needed",
              ]),
              "Armed struggle was needed where colonial powers or settler regimes refused to negotiate",
              [
                "Identify the obstacle.",
                "Explain why force was required.",
              ],
            ),
            q1(
              "hist11a-strug-11",
              "standard",
              "Describe the role of the press and trade unions in independence movements.",
              text([
                "newspapers spread nationalist ideas and criticised colonial rule; trade unions organised workers to strike, disrupting the colonial economy and pressuring the government",
                "press spread ideas; unions disrupted the economy",
              ]),
              "The press spread nationalist ideas and unions disrupted the colonial economy",
              [
                "Explain the press role.",
                "Explain the union role.",
              ],
            ),
            q1(
              "hist11a-strug-12",
              "standard",
              "Compare Ghana's and Algeria's independence struggles.",
              text([
                "Ghana achieved independence mainly through political organisation and negotiation (1957); Algeria required a long armed war against France (1954–1962)",
                "Ghana political; Algeria armed",
              ]),
              "Ghana was largely political while Algeria fought an armed war against France",
              [
                "Describe Ghana's method.",
                "Describe Algeria's method.",
              ],
            ),
            q1(
              "hist11a-strug-13",
              "standard",
              "Explain how colonial powers responded to armed liberation movements.",
              text([
                "they used military repression, torture, detention without trial and divide-and-rule tactics to weaken the movements",
                "military repression and divide-and-rule",
              ]),
              "Colonial powers used military repression, detention and divide-and-rule tactics",
              [
                "Give a military response.",
                "Give a political tactic.",
              ],
            ),
            q1(
              "hist11a-strug-14",
              "standard",
              "Name two consequences of armed struggles for independence in Africa.",
              text([
                "heavy civilian casualties and destruction; emergence of militarised states; bitterness and lasting resentment toward former colonial powers",
                "casualties and militarised states",
              ]),
              "Heavy casualties, destruction and the emergence of militarised states",
              [
                "Give a human cost.",
                "Give a political consequence.",
              ],
            ),
            q1(
              "hist11a-strug-15",
              "standard",
              "Describe the role of women in African liberation movements.",
              text([
                "women served as combatants, couriers, intelligence gatherers and organisers, though their contributions were often under-recognised after independence",
                "combatants, couriers and organisers",
              ]),
              "Women were combatants, couriers and organisers, often under-recognised afterwards",
              [
                "Give two roles.",
                "Note the recognition gap.",
              ],
            ),
            bq({
              key: "hist11a-strug-16",
              difficulty: "standard",
              prompt:
                "Give two differences between armed and peaceful struggles for independence.",
              answer: text([
                "armed struggle uses guerrilla warfare and causes heavy casualties while peaceful struggle uses strikes, boycotts and negotiations; armed struggle is often slower but harder for colonial powers to ignore",
                "armed uses force and causes casualties; peaceful uses non-violent methods",
              ]),
              finalAnswer:
                "Armed struggle uses force and causes casualties; peaceful struggle uses non-violent methods",
              steps: [
                ["Difference 1: method — force vs non-violent action.", "Award 1 mark.", "A1"],
                ["Difference 2: cost — casualties and destruction vs lower human cost.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-strug-17",
              "standard",
              "Evaluate the argument that armed struggle was justified in the fight against colonial rule.",
              text([
                "justified where colonial powers used repression and refused negotiation; the struggle achieved freedom but at high human cost; peaceful methods were preferred where possible",
                "justified where repression left no alternative, at high cost",
              ]),
              "Armed struggle was justified where colonial repression left no peaceful alternative, though costly",
              [
                "Give the justification.",
                "Balance with the human cost.",
              ],
            ),
            q1(
              "hist11a-strug-18",
              "advanced",
              "Explain why some liberation movements became divided during the struggle.",
              text([
                "movements split over strategy (armed vs peaceful), ideology and leadership rivalries; colonial powers exploited these divisions through divide-and-rule",
                "strategy, ideology and leadership rivalries; colonial divide-and-rule",
              ]),
              "Divisions arose over strategy, ideology and leadership, exploited by colonial divide-and-rule",
              [
                "Name a source of division.",
                "Explain the colonial exploitation.",
              ],
            ),
            q1(
              "hist11a-strug-19",
              "advanced",
              "Discuss how the Cold War influenced African liberation movements.",
              text([
                "USA and USSR backed different movements and governments for geopolitical gain, sometimes prolonging conflicts; some movements received weapons and training from either bloc",
                "superpowers backed rival movements for gain",
              ]),
              "Superpowers backed rival African movements for geopolitical gain, sometimes prolonging conflicts",
              [
                "Identify the rivalry.",
                "Explain the effect on African struggles.",
              ],
            ),
            q1(
              "hist11a-strug-20",
              "foundation",
              "Compare the struggles for independence in Kenya and Zimbabwe.",
              text([
                "Kenya: Mau Mau against British colonial rule, independence 1963; Zimbabwe: nationalists against white minority Rhodesian regime, independence 1980; both combined political and armed struggle",
                "both fought entrenched rule; Kenya 1963, Zimbabwe 1980",
              ]),
              "Both faced entrenched rule — Kenya against Britain (1963), Zimbabwe against white minority rule (1980)",
              [
                "Describe Kenya's struggle.",
                "Describe Zimbabwe's struggle.",
              ],
            ),
            bq({
              key: "hist11a-strug-21",
              difficulty: "advanced",
              prompt:
                "To what extent did armed struggle contribute to African independence? Give two arguments for and one against.",
              answer: text([
                "for: forced colonial powers that refused negotiation to concede; against: caused heavy casualties and sometimes left militarised states; balanced judgement needed",
                "forced concessions but at heavy human cost",
              ]),
              finalAnswer:
                "Armed struggle helped achieve independence but at a high human cost",
              steps: [
                ["Argument for: dislodged regimes that refused negotiation.", "Award 1 mark.", "A1"],
                ["Argument for: inspired other movements and drew international attention.", "Award 1 mark.", "A1"],
                ["Argument against: heavy casualties, destruction and militarised post-independence states.", "Award 1 mark.", "A1"],
                ["Balanced conclusion.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-strug-22",
              "advanced",
              "Explain why the land question was central to Kenya's independence struggle.",
              text([
                "colonial land alienation had dispossessed Africans of their land for settler farms; landlessness drove grievances behind Mau Mau and remained unresolved at independence",
                "land alienation caused grievances and drove Mau Mau",
              ]),
              "Colonial land alienation dispossessed Africans, driving the Mau Mau struggle",
              [
                "Explain land alienation.",
                "Link to the struggle.",
              ],
            ),
            q1(
              "hist11a-strug-23",
              "standard",
              "Discuss the contribution of Pan-African conferences to independence movements.",
              text([
                "conferences like Manchester 1945 and Accra 1958 united nationalists, shared strategies and gave movements international legitimacy and solidarity",
                "united nationalists and gave international legitimacy",
              ]),
              "Pan-African conferences united nationalists and gave movements international legitimacy",
              [
                "Name a conference.",
                "Explain its contribution.",
              ],
            ),
            q1(
              "hist11a-strug-24",
              "foundation",
              "Why did Portugal's colonies take longer to gain independence than British ones?",
              text([
                "Portugal under Salazar's regime refused decolonisation and fought prolonged wars in Angola, Mozambique and Guinea-Bissau; independence came only after the 1974 Carnation Revolution",
                "Portugal refused decolonisation until 1974",
              ]),
              "Portugal's dictatorship refused decolonisation until the 1974 revolution",
              [
                "Identify Portugal's stance.",
                "Explain the turning point.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "cold-war-and-new-world-order",
      title: "Cold War and the New World Order",
      description:
        "Examine the Cold War rivalry in depth and the post-1991 world of globalisation.",
      concepts: [
        makeConcept({
          slug: "cold-war-rivalry-in-depth",
          title: "The Cold War rivalry in depth",
          summary:
            "Analyse the arms race, proxy wars, Space Race and non-alignment during the Cold War.",
          lesson: {
            objectives: [
              "Explain the arms race and nuclear deterrence",
              "Describe proxy wars and their African impact",
              "Evaluate the Space Race and the policy of containment",
            ],
            explanation: [
              "The Cold War was a rivalry between the USA and USSR fought through every means short of direct war. The arms race saw both sides build massive nuclear arsenals; nuclear deterrence meant each feared destruction if it attacked the other.",
              "Proxy wars were conflicts where superpowers supported opposing sides without fighting each other directly — Korea, Vietnam, Angola and Ethiopia-Somalia. In Africa, the Cold War turned liberation and civil conflicts into arenas of superpower competition.",
              "The Space Race began with the Soviet Sputnik (1957) and ended with the American Moon landing (1969). It demonstrated technological superiority and had military and propaganda value.",
              "The US policy of containment aimed to stop the spread of communism; the USSR promoted world revolution. Non-aligned nations, formalised at Bandung 1955 and the Non-Aligned Movement, refused to join either bloc. The Cold War ended with the fall of the Berlin Wall (1989) and USSR dissolution (1991).",
            ],
            keyFacts: [
              {
                title: "Arms race",
                statement:
                  "US and USSR nuclear weapons buildup creating deterrence.",
              },
              {
                title: "Proxy war",
                statement:
                  "Superpowers backing rival sides without direct fighting.",
              },
              {
                title: "Space Race",
                statement: "Sputnik 1957 to Moon landing 1969.",
              },
              {
                title: "Non-alignment",
                statement: "Bandung 1955; NAM refused to join either bloc.",
              },
            ],
            workedExample: {
              problem:
                "Explain what a proxy war is and give one African example.",
              steps: [
                "A proxy war is a conflict where superpowers support rival sides without fighting each other.",
                "In Angola, USA and USSR backed rival movements, prolonging the civil war.",
              ],
              answer:
                "A proxy war is superpower-backed conflict; Angola is an African example",
            },
            commonMistakes: [
              "Thinking the arms race produced a real war — deterrence prevented direct conflict",
              "Confusing proxy wars with direct superpower fighting",
              "Ignoring that the Cold War had real victims in Africa and Asia",
            ],
            realLifeLink:
              "Kenya maintained a non-aligned foreign policy, accepting aid from both blocs while avoiding military alliances.",
            diagrams: [coldWarTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Nuclear deterrence",
              statement:
                "Fear of mutual destruction preventing direct superpower war.",
            },
            {
              kind: "definition",
              title: "Proxy war",
              statement:
                "Superpowers backing rival sides in third-party conflicts.",
            },
            {
              kind: "principle",
              title: "Containment",
              statement:
                "US policy to prevent the spread of communism.",
            },
          ],
          questions: [
            q1(
              "hist11a-cw-01",
              "foundation",
              "The arms race during the Cold War refers to:",
              mcq(
                [
                  "Both sides building up weapons, especially nuclear weapons",
                  "A race to build the fastest cars",
                  "Competition in Olympic sports",
                  "Building bigger armies only",
                ],
                0,
              ),
              "Both sides building up weapons, especially nuclear weapons",
              ["Arms race = weapons buildup."],
            ),
            q1(
              "hist11a-cw-02",
              "foundation",
              "A proxy war is:",
              mcq(
                [
                  "A war between two neighbouring countries only",
                  "A conflict where superpowers support rival sides without fighting each other",
                  "A war fought by United Nations forces",
                  "A war between colonial powers",
                ],
                1,
              ),
              "A conflict where superpowers support rival sides without fighting each other",
              ["Proxy war = indirect superpower conflict."],
              coldWarTable,
            ),
            q1(
              "hist11a-cw-03",
              "foundation",
              "Sputnik (1957) was significant because it was:",
              mcq(
                [
                  "The first atomic bomb",
                  "The first artificial satellite, starting the Space Race",
                  "A NATO military base",
                  "The Berlin Wall",
                ],
                1,
              ),
              "The first artificial satellite, starting the Space Race",
              ["Sputnik launched 1957 by USSR."],
            ),
            q1(
              "hist11a-cw-04",
              "foundation",
              "The Cuban Missile Crisis of 1962 nearly caused:",
              mcq(
                [
                  "A world war between USA and USSR",
                  "The end of the Cold War",
                  "Cuba's independence",
                  "A war between Cuba and the USA",
                ],
                0,
              ),
              "A world war between USA and USSR",
              ["Missile crisis brought superpowers to brink of war."],
            ),
            q1(
              "hist11a-cw-05",
              "foundation",
              "NATO was formed by:",
              mcq(
                [
                  "The USSR and Eastern Europe",
                  "The USA and Western allies",
                  "African independence movements",
                  "The United Nations",
                ],
                1,
              ),
              "The USA and Western allies",
              ["NATO = capitalist bloc military alliance."],
            ),
            q1(
              "hist11a-cw-06",
              "foundation",
              "The policy of 'containment' was aimed at:",
              mcq(
                [
                  "Containing the spread of communism",
                  "Containing Africa's independence movements",
                  "Stopping nuclear testing",
                  "Containing inflation",
                ],
                0,
              ),
              "Containing the spread of communism",
              ["Containment = US policy against communism."],
            ),
            q1(
              "hist11a-cw-07",
              "foundation",
              "The Bandung Conference of 1955 led to the formation of:",
              mcq(
                [
                  "NATO",
                  "The Non-Aligned Movement",
                  "The Warsaw Pact",
                  "The African Union",
                ],
                1,
              ),
              "The Non-Aligned Movement",
              ["Bandung was the foundation of non-alignment."],
            ),
            q1(
              "hist11a-cw-08",
              "standard",
              "Explain what is meant by nuclear deterrence.",
              text([
                "nuclear deterrence is the situation where both superpowers fear mutual destruction, preventing direct war",
                "fear of nuclear destruction preventing direct war",
              ]),
              "Mutual fear of nuclear destruction prevented direct superpower war",
              ["Define deterrence.", "Explain why it prevented war."],
            ),
            q1(
              "hist11a-cw-09",
              "standard",
              "Give two examples of proxy wars during the Cold War.",
              text([
                "Korean War, Vietnam War, Angola civil war, Ethiopia-Somalia war",
                "Korea and Vietnam",
              ]),
              "e.g. Korean War and Vietnam War (also Angola)",
              ["Name example one.", "Name example two."],
              coldWarTable,
            ),
            q1(
              "hist11a-cw-10",
              "standard",
              "Explain how the Cold War affected Africa.",
              text([
                "superpowers backed rival governments and liberation movements in Africa, turning independence struggles and civil wars into proxy conflicts and prolonging instability",
                "superpowers backed rival African movements",
              ]),
              "Superpowers backed rival African movements, turning conflicts into proxy wars",
              ["Identify the rivalry.", "Explain the African effect."],
            ),
            q1(
              "hist11a-cw-11",
              "standard",
              "Describe the Space Race and its outcome.",
              text([
                "the USSR launched Sputnik first (1957) but the USA landed astronauts on the Moon (1969), winning the technological race",
                "Sputnik first, US Moon landing 1969",
              ]),
              "USSR led early with Sputnik; USA won with the 1969 Moon landing",
              ["Give the Soviet achievement.", "Give the American achievement."],
            ),
            q1(
              "hist11a-cw-12",
              "standard",
              "Explain the principle of non-alignment during the Cold War.",
              text([
                "non-aligned nations refused to join either the US or Soviet bloc, seeking independence and aid from both sides",
                "refusing to join either bloc",
              ]),
              "Non-aligned nations refused to join either bloc to preserve independence",
              ["Define non-alignment.", "Give a benefit."],
            ),
            q1(
              "hist11a-cw-13",
              "standard",
              "Why did superpowers prefer proxy wars to direct conflict?",
              text([
                "direct nuclear war risked mutual destruction; proxy wars allowed competition without risking the homelands",
                "avoided nuclear risk while still competing",
              ]),
              "Direct war risked nuclear destruction, so they fought through proxies",
              ["Identify the nuclear risk.", "Explain the proxy advantage."],
            ),
            q1(
              "hist11a-cw-14",
              "standard",
              "Name two consequences of the arms race for the superpowers.",
              text([
                "huge military spending diverted resources from social needs; fear and insecurity; environmental damage from weapons testing",
                "huge spending and insecurity",
              ]),
              "Massive military spending and widespread insecurity",
              ["Give a cost.", "Give another cost or consequence."],
            ),
            bq({
              key: "hist11a-cw-15",
              difficulty: "standard",
              prompt:
                "State two features of the communist bloc and two of the capitalist bloc.",
              answer: text([
                "communist: planned economy, one-party rule, Warsaw Pact; capitalist: free markets, democracy, NATO",
                "communist: planned/one-party; capitalist: free market/democracy",
              ]),
              finalAnswer:
                "Communist: planned economy and one-party rule; capitalist: free markets and democracy",
              steps: [
                ["Communist feature 1: planned economy or one-party rule.", "Award 1 mark.", "A1"],
                ["Communist feature 2: Warsaw Pact alliance.", "Award 1 mark.", "A1"],
                ["Capitalist feature 1: free markets or private property.", "Award 1 mark.", "A1"],
                ["Capitalist feature 2: democracy or NATO alliance.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-cw-16",
              "standard",
              "Evaluate the success of the US policy of containment.",
              text([
                "containment prevented Soviet expansion in Western Europe and Korea but failed in Vietnam and Cuba; it was costly and sometimes pushed rivals together",
                "partly successful — stopped expansion in Europe, failed in Asia",
              ]),
              "Containment succeeded in Western Europe but failed in Vietnam and parts of Asia",
              [
                "Give a success.",
                "Give a failure and judge overall.",
              ],
            ),
            q1(
              "hist11a-cw-17",
              "advanced",
              "Discuss the impact of the Cold War on African development.",
              text([
                "superpower rivalry turned African conflicts into proxy wars, prolonged instability, diverted resources to military spending and sometimes propped up dictators",
                "proxy wars, instability and military spending",
              ]),
              "Cold War rivalry prolonged African conflicts and undermined development",
              [
                "Identify proxy wars.",
                "Explain the development impact.",
              ],
            ),
            q1(
              "hist11a-cw-18",
              "standard",
              "Was the Cold War a 'hot' war for Africa and Asia? Discuss.",
              text([
                "for ordinary Africans and Asians it was hot — they fought and died in Korea, Vietnam, Angola and other proxy wars even though USA and USSR never fought directly",
                "yes for third parties despite no direct superpower war",
              ]),
              "Yes for third parties who fought proxy wars despite no direct superpower conflict",
              [
                "Clarify no direct superpower war.",
                "Give African/Asian examples of real fighting.",
              ],
            ),
            q1(
              "hist11a-cw-19",
              "foundation",
              "Explain how the Space Race served political and military purposes.",
              text([
                "space achievements demonstrated technological superiority, boosted national prestige and had military implications for missile technology",
                "prestige and missile technology",
              ]),
              "Space achievements boosted prestige and advanced missile technology",
              [
                "Identify the prestige factor.",
                "Identify the military factor.",
              ],
            ),
            bq({
              key: "hist11a-cw-20",
              difficulty: "advanced",
              prompt:
                "Explain two reasons why the Cold War ended in 1989–91.",
              answer: text([
                "the Soviet economy could not sustain the arms race and military commitments; reforms under Gorbachev (glasnost and perestroika) loosened control; the Berlin Wall fell in 1989 and the USSR dissolved in 1991",
                "economic strain and reforms led to collapse",
              ]),
              finalAnswer:
                "Economic strain and Soviet reforms led to the fall of the Wall and USSR dissolution",
              steps: [
                ["Reason 1: economic burden of the arms race on the USSR.", "Award 1 mark.", "A1"],
                ["Reason 2: Gorbachev's reforms (glasnost, perestroika) weakening the system.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-cw-21",
              "advanced",
              "Discuss the role of nuclear weapons in keeping the peace during the Cold War.",
              text([
                "nuclear deterrence prevented direct war because both sides feared mutual destruction; however it created constant fear and a costly arms race",
                "deterrence prevented war but created fear and cost",
              ]),
              "Nuclear deterrence prevented direct war but at the cost of fear and an arms race",
              [
                "Explain deterrence.",
                "Give a downside.",
              ],
            ),
            q1(
              "hist11a-cw-22",
              "foundation",
              "Compare the economic systems of the two Cold War blocs.",
              text([
                "capitalist bloc: free markets, private property, consumer choice; communist bloc: state-owned enterprises, planned economy, central control",
                "free market vs planned economy",
              ]),
              "Capitalist free markets vs communist planned economy",
              [
                "Describe the capitalist economy.",
                "Describe the communist economy.",
              ],
            ),
            q1(
              "hist11a-cw-23",
              "foundation",
              "Why did newly independent African states often adopt non-alignment?",
              text([
                "they wanted to preserve independence, avoid entanglement in superpower rivalry and could receive aid from both blocs",
                "to stay independent and get aid from both sides",
              ]),
              "To preserve independence and receive aid from both blocs",
              [
                "Identify the motive.",
                "Give the practical benefit.",
              ],
            ),
            q1(
              "hist11a-cw-24",
              "advanced",
              "Evaluate whether the Cold War was won or ended.",
              text([
                "it ended rather than being won — the USSR collapsed under economic strain and internal reform; the USA emerged as the sole superpower but did not 'defeat' communism militarily",
                "ended by Soviet collapse, not US victory",
              ]),
              "The Cold War ended through Soviet collapse, not a US military victory",
              [
                "State how it ended.",
                "Evaluate whether it was 'won'.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "post-cold-war-world",
          title: "The post-Cold War world and globalisation",
          summary:
            "Describe the world after 1991 — globalisation, the new world order and emerging challenges.",
          lesson: {
            objectives: [
              "Describe events marking the end of the Cold War",
              "Explain globalisation and its effects",
              "Discuss challenges of the new world order",
            ],
            explanation: [
              "The Cold War ended with the fall of the Berlin Wall in November 1989 and the dissolution of the USSR in December 1991. The USA emerged as the sole superpower — a period some called the 'unipolar moment'.",
              "Globalisation is the increasing interconnectedness of the world through trade, communication, technology and culture. It accelerated with the internet, container shipping and multinational corporations, creating both opportunities and inequalities.",
              "The new world order brought new challenges: the Gulf War (1991), the breakup of Yugoslavia, the September 11 attacks (2001) and the 'war on terror', the rise of China as an economic power, and global problems like climate change and pandemics.",
              "For Africa, the post-Cold War era brought new opportunities — the African Union, regional integration, democratisation and global markets — but also challenges like conflict, debt and uneven participation in the global economy.",
            ],
            keyFacts: [
              {
                title: "Berlin Wall",
                statement: "Fell November 1989 — symbol of Cold War end.",
              },
              {
                title: "USSR dissolution",
                statement: "December 1991 — ended the Cold War.",
              },
              {
                title: "Globalisation",
                statement:
                  "Increasing worldwide interconnectedness through trade and technology.",
              },
              {
                title: "9/11",
                statement: "2001 terrorist attacks reshaping world security.",
              },
            ],
            workedExample: {
              problem: "Define globalisation and give one advantage and one disadvantage.",
              steps: [
                "Globalisation = worldwide interconnectedness.",
                "Advantage: markets and information; disadvantage: inequality and cultural erosion.",
              ],
              answer:
                "Globalisation is worldwide interconnectedness; it brings markets but also inequality",
            },
            commonMistakes: [
              "Thinking the Cold War ended with a single event — it was a process from 1989–91",
              "Believing globalisation only benefits rich countries — it affects all",
              "Ignoring that new conflicts replaced Cold War rivalry",
            ],
            realLifeLink:
              "Kenyan students access global learning through the internet — a direct product of globalisation — while rural-urban digital divides show its uneven effects.",
          },
          principles: [
            {
              kind: "definition",
              title: "Globalisation",
              statement:
                "Increasing worldwide interconnectedness through trade, technology and culture.",
            },
            {
              kind: "definition",
              title: "New world order",
              statement:
                "Post-1991 world dominated by the USA and economic globalisation.",
            },
            {
              kind: "principle",
              title: "Challenges",
              statement:
                "Terrorism, inequality, climate change and uneven development.",
            },
          ],
          questions: [
            q1(
              "hist11a-post-01",
              "foundation",
              "The Berlin Wall fell in:",
              mcq(["1985", "1989", "1991", "1995"], 1),
              "1989",
              ["Berlin Wall fell November 1989."],
            ),
            q1(
              "hist11a-post-02",
              "foundation",
              "The USSR dissolved in:",
              mcq(["1989", "1991", "1993", "2000"], 1),
              "1991",
              ["USSR dissolved December 1991."],
            ),
            q1(
              "hist11a-post-03",
              "foundation",
              "Globalisation refers to:",
              mcq(
                [
                  "The spread of one country's language worldwide",
                  "Increasing worldwide interconnectedness through trade, technology and culture",
                  "The end of all borders",
                  "A type of international organisation",
                ],
                1,
              ),
              "Increasing worldwide interconnectedness through trade, technology and culture",
              ["Globalisation = worldwide interconnectedness."],
            ),
            q1(
              "hist11a-post-04",
              "foundation",
              "The September 11 attacks occurred in:",
              mcq(["1999", "2001", "2003", "2011"], 1),
              "2001",
              ["9/11 attacks were in 2001."],
            ),
            q1(
              "hist11a-post-05",
              "foundation",
              "After the Cold War, the dominant superpower was:",
              mcq(["The USSR", "The USA", "China", "The UN"], 1),
              "The USA",
              ["USA emerged as sole superpower."],
            ),
            q1(
              "hist11a-post-06",
              "foundation",
              "The Gulf War of 1991 was fought over:",
              mcq(
                [
                  "The breakup of Yugoslavia",
                  "Iraq's invasion of Kuwait",
                  "The fall of the Berlin Wall",
                  "The end of apartheid",
                ],
                1,
              ),
              "Iraq's invasion of Kuwait",
              ["Gulf War = Iraq invaded Kuwait."],
            ),
            q1(
              "hist11a-post-07",
              "foundation",
              "Which technology most accelerated globalisation?",
              mcq(
                [
                  "The steam engine",
                  "The internet and digital communication",
                  "The printing press",
                  "Radio broadcasting",
                ],
                1,
              ),
              "The internet and digital communication",
              ["Internet connected the world."],
            ),
            q1(
              "hist11a-post-08",
              "standard",
              "Give two consequences of the Cold War ending in 1991.",
              text([
                "USA became sole superpower; collapse of communist states; reduced nuclear threat; new conflicts emerged",
                "US dominance and collapse of communism",
              ]),
              "USA became sole superpower and communist states collapsed",
              [
                "Give one consequence.",
                "Give a second consequence.",
              ],
            ),
            q1(
              "hist11a-post-09",
              "standard",
              "Explain two ways globalisation benefits countries.",
              text([
                "access to larger markets for goods; access to information, technology and ideas; foreign investment and jobs",
                "larger markets and access to technology",
              ]),
              "Access to larger markets, technology and foreign investment",
              [
                "Give benefit one.",
                "Give benefit two.",
              ],
            ),
            q1(
              "hist11a-post-10",
              "standard",
              "Explain two negative effects of globalisation.",
              text([
                "widening inequality between rich and poor; cultural erosion as global brands dominate; job losses to foreign competition",
                "inequality and cultural erosion",
              ]),
              "Widening inequality and cultural erosion",
              [
                "Give one negative effect.",
                "Give a second negative effect.",
              ],
            ),
            q1(
              "hist11a-post-11",
              "standard",
              "Describe the 'war on terror' that followed the 9/11 attacks.",
              text([
                "the USA and allies launched military campaigns against terrorist groups and states accused of harbouring them, including Afghanistan and Iraq",
                "military campaigns against terrorist groups",
              ]),
              "Military campaigns against terrorist groups and their supporters",
              [
                "Identify the trigger.",
                "Describe the response.",
              ],
            ),
            q1(
              "hist11a-post-12",
              "standard",
              "Explain how globalisation affects Kenya.",
              text([
                "Kenya gains access to global markets, technology and tourism revenue; but faces competition, uneven benefits and cultural influences",
                "market access and technology but uneven benefits",
              ]),
              "Kenya gains markets and technology but faces uneven benefits",
              [
                "Give a benefit for Kenya.",
                "Give a challenge.",
              ],
            ),
            q1(
              "hist11a-post-13",
              "standard",
              "What is meant by the 'unipolar moment' after 1991?",
              text([
                "the period when the USA was the sole dominant superpower without a rival bloc",
                "USA sole superpower period",
              ]),
              "The period when the USA was the sole dominant superpower",
              ["Define the term.", "Explain why it was unipolar."],
            ),
            bq({
              key: "hist11a-post-14",
              difficulty: "standard",
              prompt:
                "State two events that marked the end of the Cold War.",
              answer: text([
                "fall of the Berlin Wall in 1989 and dissolution of the USSR in 1991",
                "Berlin Wall 1989 and USSR 1991",
              ]),
              finalAnswer: "Fall of Berlin Wall (1989) and USSR dissolution (1991)",
              steps: [
                ["Event 1: fall of Berlin Wall 1989.", "Award 1 mark.", "A1"],
                ["Event 2: dissolution of USSR 1991.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-post-15",
              "advanced",
              "Evaluate whether globalisation has been beneficial for developing countries like Kenya.",
              text([
                "benefits: market access, technology, remittances; drawbacks: dependency, inequality, cultural loss; overall mixed with uneven gains",
                "mixed — benefits but also dependency and inequality",
              ]),
              "Globalisation has brought both opportunities and challenges for developing countries",
              [
                "Give benefits.",
                "Give drawbacks and judge.",
              ],
            ),
            q1(
              "hist11a-post-16",
              "foundation",
              "Discuss the rise of China as a global power after the Cold War.",
              text([
                "China's economic reforms made it a manufacturing and trading giant, challenging US dominance and shifting the world toward a multipolar order",
                "economic reforms made China a global power",
              ]),
              "China's economic rise challenged US dominance toward a multipolar world",
              [
                "Identify China's growth.",
                "Explain the effect on world order.",
              ],
            ),
            q1(
              "hist11a-post-17",
              "standard",
              "Explain why terrorism became a major international concern after 2001.",
              text([
                "the 9/11 attacks showed non-state actors could strike superpowers; responses included wars in Afghanistan and Iraq and new security measures worldwide",
                "9/11 showed terrorists could strike anywhere",
              ]),
              "9/11 showed non-state actors could strike anywhere, prompting global counter-terrorism",
              [
                "Identify the attack.",
                "Describe the global response.",
              ],
            ),
            q1(
              "hist11a-post-18",
              "advanced",
              "Discuss the challenges facing Africa in the post-Cold War era.",
              text([
                "conflicts and instability, debt burdens, uneven participation in global trade, health challenges like HIV/AIDS and the need for good governance and regional integration",
                "conflict, debt, inequality and governance",
              ]),
              "Africa faces conflict, debt, uneven trade participation and governance challenges",
              [
                "Give two challenges.",
                "Link to development needs.",
              ],
            ),
            bq({
              key: "hist11a-post-19",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which globalisation has changed international relations since 1991.",
              answer: text([
                "economic interdependence means national economies are linked through trade and finance; information flows instantly through the internet, making events globally visible; also rise of new powers like China",
                "economic interdependence and instant information flow",
              ]),
              finalAnswer:
                "Economic interdependence and instant global information flow changed international relations",
              steps: [
                ["Change 1: economic interdependence through trade and finance.", "Award 1 mark.", "A1"],
                ["Change 2: instant information flow via the internet and digital communication.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-post-20",
              "advanced",
              "Evaluate the claim that the post-Cold War world is multipolar rather than unipolar.",
              text([
                "though the USA remained dominant militarily, the rise of China, the EU, India and regional powers made the world increasingly multipolar economically and politically",
                "US military dominance but economic multipolarity",
              ]),
              "The world became economically multipolar despite US military dominance",
              [
                "Acknowledge US dominance.",
                "Give rising powers as evidence.",
              ],
            ),
            q1(
              "hist11a-post-21",
              "standard",
              "Explain the relationship between globalisation and the digital divide.",
              text([
                "globalisation is driven by digital technology, but those without access are excluded — the digital divide means globalisation benefits are unevenly distributed",
                "technology drives globalisation but access is unequal",
              ]),
              "Globalisation depends on digital access which is unevenly distributed",
              [
                "Identify the link.",
                "Explain the inequality.",
              ],
            ),
            q1(
              "hist11a-post-22",
              "foundation",
              "Discuss how the breakup of Yugoslavia illustrates post-Cold War instability.",
              text([
                "after communism collapsed, ethnic nationalism revived, breaking Yugoslavia into rival states and causing wars in the 1990s — showing new conflicts replaced Cold War rivalry",
                "ethnic nationalism caused wars after communism fell",
              ]),
              "Ethnic nationalism after communism's collapse caused wars in the 1990s",
              [
                "Identify the cause.",
                "Explain the consequence.",
              ],
            ),
            q1(
              "hist11a-post-23",
              "advanced",
              "Why is climate change considered a global challenge of the new world order?",
              text([
                "climate change crosses all borders, requires international cooperation to reduce emissions and affects all countries regardless of wealth",
                "crosses borders and needs international cooperation",
              ]),
              "Climate change crosses borders and requires global cooperation",
              [
                "Explain the global nature.",
                "Explain the cooperation needed.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "kenyan-governance-and-integration",
      title: "Kenyan Governance and Regional Integration",
      description:
        "Examine the 2010 Constitution, devolution, separation of powers and regional integration bodies.",
      concepts: [
        makeConcept({
          slug: "constitutionalism-and-devolution",
          title: "Constitutionalism and devolution",
          summary:
            "Explain the 2010 Constitution, devolution, separation of powers and checks and balances.",
          lesson: {
            objectives: [
              "Describe the key features of the 2010 Constitution",
              "Explain devolution and the 47 counties",
              "Describe separation of powers and checks and balances",
            ],
            explanation: [
              "The Constitution of Kenya 2010 replaced the independence constitution of 1963. It was approved by referendum in August 2010 and introduced a new system of government. It is the supreme law of the land — all laws and actions must conform to it.",
              "Devolution created 47 county governments with elected governors and assemblies. Powers were transferred to counties in areas like health, agriculture, local roads, trade and pre-primary education, while national government retains defence, foreign affairs, national roads and currency.",
              "Separation of powers divides government into three arms: the Executive (President and Cabinet), the Legislature (Parliament — National Assembly and Senate) and the Judiciary (courts). Each checks the others through mechanisms like impeachment, oversight committees and judicial review.",
              "Checks and balances include: Parliament making laws and overseeing the executive; the courts interpreting the Constitution and reviewing government actions; independent commissions like IEBC, the Ethics and Anti-Corruption Commission and the Judiciary ensuring accountability.",
            ],
            keyFacts: [
              {
                title: "2010 Constitution",
                statement:
                  "Supreme law approved by referendum August 2010.",
              },
              {
                title: "Devolution",
                statement: "47 county governments with real powers.",
              },
              {
                title: "Separation of powers",
                statement:
                  "Executive, Legislature and Judiciary as separate arms.",
              },
              {
                title: "Checks and balances",
                statement: "Each arm oversees the others.",
              },
            ],
            workedExample: {
              problem:
                "Name the three arms of government and one power of each.",
              steps: [
                "Executive: implements laws and policy.",
                "Legislature: makes laws.",
                "Judiciary: interprets law and resolves disputes.",
              ],
              answer:
                "Executive implements, Legislature makes laws, Judiciary interprets",
            },
            commonMistakes: [
              "Thinking devolution abolished the national government — both levels coexist",
              "Believing the President controls all power — checks limit executive power",
              "Confusing the Senate's role with the National Assembly's",
            ],
            realLifeLink:
              "Kenyan citizens elect governors and county assembly members every five years — direct exercise of devolved democracy.",
            diagrams: [devolutionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Supreme law",
              statement:
                "The Constitution overrides all other laws and government actions.",
            },
            {
              kind: "definition",
              title: "Devolution",
              statement:
                "Transfer of powers and resources to county governments.",
            },
            {
              kind: "principle",
              title: "Checks and balances",
              statement:
                "Each arm of government oversees the others to prevent abuse of power.",
            },
          ],
          questions: [
            q1(
              "hist11a-const-01",
              "foundation",
              "The current Kenyan Constitution was approved in:",
              mcq(["1963", "2002", "2010", "2015"], 2),
              "2010",
              ["Constitution approved by referendum August 2010."],
            ),
            q1(
              "hist11a-const-02",
              "foundation",
              "Devolution in Kenya created how many county governments?",
              mcq(["8", "25", "47", "105"], 2),
              "47",
              ["Kenya has 47 counties under devolution."],
              devolutionFlow,
            ),
            q1(
              "hist11a-const-03",
              "foundation",
              "The three arms of government are:",
              mcq(
                [
                  "Police, Army and Prisons",
                  "Executive, Legislature and Judiciary",
                  "National, County and Local",
                  "President, Parliament and Senate only",
                ],
                1,
              ),
              "Executive, Legislature and Judiciary",
              ["Three arms = executive, legislature, judiciary."],
            ),
            q1(
              "hist11a-const-04",
              "foundation",
              "The supreme law of Kenya is:",
              mcq(
                [
                  "An Act of Parliament",
                  "The Constitution of Kenya 2010",
                  "A presidential decree",
                  "International treaties",
                ],
                1,
              ),
              "The Constitution of Kenya 2010",
              ["The Constitution overrides all other laws."],
            ),
            q1(
              "hist11a-const-05",
              "foundation",
              "Which arm of government makes laws?",
              mcq(
                ["The Executive", "The Legislature", "The Judiciary", "The Police"],
                1,
              ),
              "The Legislature",
              ["Parliament (legislature) makes laws."],
            ),
            q1(
              "hist11a-const-06",
              "foundation",
              "Which arm of government interprets the law?",
              mcq(["Executive", "Legislature", "Judiciary", "Military"], 2),
              "Judiciary",
              ["Courts (judiciary) interpret law."],
            ),
            q1(
              "hist11a-const-07",
              "foundation",
              "County governments were created by the Constitution to:",
              mcq(
                [
                  "Replace the national government",
                  "Bring government closer to the people through devolution",
                  "Create new political parties",
                  "Control foreign policy",
                ],
                1,
              ),
              "Bring government closer to the people through devolution",
              ["Devolution = power closer to citizens."],
            ),
            q1(
              "hist11a-const-08",
              "standard",
              "Explain the meaning of devolution in Kenya.",
              text([
                "devolution is the transfer of powers, functions and resources from the national government to the 47 county governments",
                "transfer of powers to county governments",
              ]),
              "Transfer of powers and resources to 47 county governments",
              ["Define devolution.", "Mention the counties."],
              devolutionFlow,
            ),
            q1(
              "hist11a-const-09",
              "standard",
              "Give two functions devolved to county governments.",
              text([
                "health services; agriculture; local roads; pre-primary education; trade and markets; county planning",
                "health and agriculture",
              ]),
              "e.g. health services and agriculture",
              ["Give one function.", "Give a second function."],
            ),
            q1(
              "hist11a-const-10",
              "standard",
              "Give two functions retained by the national government.",
              text([
                "defence and national security; foreign affairs; national roads; currency and monetary policy; immigration",
                "defence and foreign affairs",
              ]),
              "e.g. defence and foreign affairs",
              ["Give one retained function.", "Give a second."],
            ),
            q1(
              "hist11a-const-11",
              "standard",
              "Explain what checks and balances mean in Kenya's system.",
              text([
                "each arm of government can limit the powers of the others — Parliament oversees the executive, courts review laws, commissions investigate misconduct",
                "each arm checks the powers of the others",
              ]),
              "Each arm can limit the others to prevent abuse of power",
              ["Define the concept.", "Give an example."],
            ),
            q1(
              "hist11a-const-12",
              "standard",
              "Name two independent commissions established by the 2010 Constitution.",
              text([
                "Independent Electoral and Boundaries Commission (IEBC); Ethics and Anti-Corruption Commission; Judiciary Service Commission; Commission on Revenue Allocation",
                "IEBC and Ethics and Anti-Corruption Commission",
              ]),
              "e.g. IEBC and the Ethics and Anti-Corruption Commission",
              ["Name commission one.", "Name commission two."],
            ),
            q1(
              "hist11a-const-13",
              "standard",
              "Explain why the Constitution is called the 'supreme law'.",
              text([
                "it is the highest law — all other laws, policies and government actions must conform to it; courts can strike down laws that violate it",
                "all laws must conform to it and courts enforce it",
              ]),
              "All laws and government actions must conform to the Constitution",
              ["Define supreme law.", "Explain enforcement."],
            ),
            bq({
              key: "hist11a-const-14",
              difficulty: "standard",
              prompt:
                "State two benefits of devolution for Kenya.",
              answer: text([
                "brings government closer to citizens; faster service delivery; accountability through local elections; equity by addressing regional disparities",
                "closer government, faster services, local accountability",
              ]),
              finalAnswer:
                "Devolution brings government closer, improves services and increases accountability",
              steps: [
                ["Benefit 1: government closer to citizens and faster service delivery.", "Award 1 mark.", "A1"],
                ["Benefit 2: local accountability through elections and equity for regions.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-const-15",
              "advanced",
              "Evaluate the success of devolution in Kenya.",
              text([
                "successes: better services, local accountability, infrastructure in counties; challenges: overlapping functions, funding gaps, corruption and capacity issues in some counties",
                "mixed — better services but funding and capacity challenges",
              ]),
              "Devolution has improved services but faces funding, capacity and coordination challenges",
              [
                "Give successes.",
                "Give challenges and judge.",
              ],
            ),
            q1(
              "hist11a-const-16",
              "advanced",
              "Explain how judicial review supports constitutionalism in Kenya.",
              text([
                "courts can declare laws or government actions unconstitutional and nullify them, ensuring all power conforms to the Constitution",
                "courts can strike down laws violating the Constitution",
              ]),
              "Judicial review lets courts strike down laws and actions that violate the Constitution",
              ["Define judicial review.", "Explain its role."],
            ),
            q1(
              "hist11a-const-17",
              "foundation",
              "Discuss the relationship between the National Assembly and the Senate in Kenya.",
              text([
                "the National Assembly represents all Kenyans and makes most laws; the Senate represents counties and handles county matters, revenue allocation and legislation affecting counties",
                "Assembly represents nation; Senate represents counties",
              ]),
              "National Assembly represents the nation; Senate represents counties",
              [
                "Describe the National Assembly.",
                "Describe the Senate.",
              ],
            ),
            q1(
              "hist11a-const-18",
              "advanced",
              "Explain how the 2010 Constitution strengthened public participation.",
              text([
                "it requires public participation in law-making and policy, gives citizens access to information, and provides for public consultations before major decisions",
                "requires public participation and access to information",
              ]),
              "The Constitution requires public participation in law-making and access to information",
              ["Identify the participation requirement.",
                "Give an example."],
            ),
            bq({
              key: "hist11a-const-19",
              difficulty: "advanced",
              prompt:
                "Explain two ways in which checks and balances prevent abuse of power in Kenya.",
              answer: text([
                "Parliament can impeach the President or reject budgets; courts can nullify unconstitutional laws; commissions investigate corruption and election irregularities",
                "parliamentary impeachment and judicial review",
              ]),
              finalAnswer:
                "Parliamentary oversight and judicial review limit executive power",
              steps: [
                ["Check 1: Parliament can impeach the President and oversee the executive.", "Award 1 mark.", "A1"],
                ["Check 2: courts can review and nullify unconstitutional actions.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-const-20",
              "advanced",
              "Discuss why devolution was necessary in Kenya's history.",
              text([
                "colonial and post-independence centralisation concentrated power and resources in Nairobi, marginalising regions; devolution addressed historical inequities and demanded for equity",
                "centralisation marginalised regions; devolution addressed equity",
              ]),
              "Devolution addressed historical centralisation and regional marginalisation",
              [
                "Explain the historical problem.",
                "Explain the solution.",
              ],
            ),
            q1(
              "hist11a-const-21",
              "advanced",
              "Evaluate whether the 2010 Constitution has achieved constitutionalism in Kenya.",
              text([
                "progress: new rights, devolution, independent commissions; challenges: implementation gaps, corruption, weak institutions in some areas; constitutionalism is ongoing",
                "progress made but implementation challenges remain",
              ]),
              "The Constitution advanced constitutionalism but implementation challenges remain",
              [
                "Give achievements.",
                "Give challenges and judge.",
              ],
            ),
            q1(
              "hist11a-const-22",
              "foundation",
              "Explain the difference between constitutional supremacy and parliamentary sovereignty.",
              text([
                "constitutional supremacy means the Constitution is the highest law and even Parliament cannot violate it; parliamentary sovereignty means Parliament can make any law — Kenya follows constitutional supremacy",
                "Kenya: Constitution is highest law, not Parliament",
              ]),
              "In Kenya the Constitution is supreme over Parliament",
              [
                "Define constitutional supremacy.",
                "Apply to Kenya.",
              ],
            ),
            q1(
              "hist11a-const-23",
              "advanced",
              "Discuss the challenges of implementing devolution in Kenya.",
              text([
                "overlapping functions between levels, inadequate funding, capacity gaps in counties, political interference and coordination problems",
                "overlap, funding, capacity and coordination",
              ]),
              "Implementation faces overlap, funding gaps, capacity issues and coordination problems",
              [
                "Give two challenges.",
                "Suggest how to address them.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "regional-integration",
          title: "Regional integration in Africa",
          summary:
            "Describe regional bodies such as the AU, EAC, ECOWAS and COMESA and their goals.",
          lesson: {
            objectives: [
              "Identify major regional integration bodies in Africa",
              "Explain the goals of regional integration",
              "Assess the benefits and challenges of integration",
            ],
            explanation: [
              "Regional integration is the process by which countries in a region cooperate economically, politically and socially. Bodies include the African Union (AU), the East African Community (EAC), ECOWAS (West Africa), COMESA and IGAD (Horn of Africa).",
              "The AU, founded as the OAU in 1963 and renamed in 2002, aims for political and economic integration of the whole continent. The EAC — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DRC and Somalia — aims for a customs union and common market with free movement of goods, services and people.",
              "Integration progresses through stages: free trade area (remove tariffs), customs union (common external tariff), common market (free movement of factors) and economic union (common policies). The EAC Common Market Protocol of 2010 advanced this process.",
              "Benefits include larger markets, economies of scale, peace and stability, shared infrastructure and stronger negotiating power. Challenges include loss of sovereignty, uneven benefits, non-tariff barriers, weak infrastructure and political differences.",
            ],
            keyFacts: [
              {
                title: "African Union",
                statement: "Founded as OAU 1963, renamed AU 2002.",
              },
              {
                title: "EAC",
                statement:
                  "East African Community — Kenya, Uganda, Tanzania and others.",
              },
              {
                title: "ECOWAS",
                statement: "Economic Community of West African States.",
              },
              {
                title: "COMESA",
                statement: "Common Market for Eastern and Southern Africa.",
              },
            ],
            workedExample: {
              problem:
                "Distinguish between a free trade area and a customs union.",
              steps: [
                "Free trade area: members remove tariffs among themselves.",
                "Customs union: members also adopt a common external tariff on outsiders.",
              ],
              answer:
                "FTA removes internal tariffs; customs union adds a common external tariff",
            },
            commonMistakes: [
              "Confusing the AU with the EAC — AU is continental, EAC is regional",
              "Thinking integration means losing all sovereignty — it is voluntary cooperation",
              "Believing integration is only economic — it includes political and social goals",
            ],
            realLifeLink:
              "Kenyan traders can move goods freely within the EAC common market — a direct benefit of regional integration.",
            diagrams: [orgTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Regional integration",
              statement:
                "Cooperation among countries in a region for economic, political and social gains.",
            },
            {
              kind: "principle",
              title: "Stages",
              statement:
                "Free trade area → customs union → common market → economic union.",
            },
            {
              kind: "principle",
              title: "Benefits",
              statement:
                "Larger markets, economies of scale, peace, shared infrastructure.",
            },
          ],
          questions: [
            q1(
              "hist11a-int-01",
              "foundation",
              "The African Union was originally founded as:",
              mcq(
                ["The EAC",
                  "The Organisation of African Unity (OAU)",
                  "ECOWAS",
                  "COMESA"],
                1,
              ),
              "The Organisation of African Unity (OAU)",
              ["AU founded as OAU in 1963."],
              orgTable,
            ),
            q1(
              "hist11a-int-02",
              "foundation",
              "The East African Community includes which countries?",
              mcq(
                [
                  "Kenya, Uganda and Tanzania only",
                  "Kenya, Uganda, Tanzania, Rwanda, Burundi and others",
                  "Nigeria, Ghana and Senegal",
                  "South Africa and Namibia",
                ],
                1,
              ),
              "Kenya, Uganda, Tanzania, Rwanda, Burundi and others",
              ["EAC has eight partner states."],
              orgTable,
            ),
            q1(
              "hist11a-int-03",
              "foundation",
              "ECOWAS is the regional body for:",
              mcq(["East Africa", "West Africa", "North Africa", "Southern Africa"], 1),
              "West Africa",
              ["ECOWAS = West Africa."],
              orgTable,
            ),
            q1(
              "hist11a-int-04",
              "foundation",
              "COMESA stands for:",
              mcq(
                [
                  "Common Market for Eastern and Southern Africa",
                  "Community of East African States",
                  "Conference of Ministers of African States",
                  "Council of African Economic Ministers",
                ],
                0,
              ),
              "Common Market for Eastern and Southern Africa",
              ["COMESA = Common Market for Eastern and Southern Africa."],
            ),
            q1(
              "hist11a-int-05",
              "foundation",
              "IGAD focuses mainly on:",
              mcq(
                ["West Africa",
                  "The Horn of Africa",
                  "Southern Africa",
                  "North Africa"],
                1,
              ),
              "The Horn of Africa",
              ["IGAD = Horn of Africa."],
              orgTable,
            ),
            q1(
              "hist11a-int-06",
              "foundation",
              "The main aim of regional integration is to:",
              mcq(
                [
                  "Create one African country",
                  "Promote cooperation for economic, political and social benefits",
                  "End all borders immediately",
                  "Replace national governments",
                ],
                1,
              ),
              "Promote cooperation for economic, political and social benefits",
              ["Integration = cooperation for mutual benefit."],
            ),
            q1(
              "hist11a-int-07",
              "standard",
              "Name the stages of regional economic integration in order.",
              text([
                "free trade area; customs union; common market; economic union",
                "FTA, customs union, common market, economic union",
              ]),
              "Free trade area → customs union → common market → economic union",
              ["List the stages in order."],
            ),
            q1(
              "hist11a-int-08",
              "standard",
              "Explain the difference between a free trade area and a customs union.",
              text([
                "free trade area removes tariffs between members; customs union also adopts a common external tariff on non-members",
                "FTA removes internal tariffs; customs union adds common external tariff",
              ]),
              "FTA removes internal tariffs; customs union adds common external tariff",
              ["Define FTA.", "Define customs union."],
            ),
            q1(
              "hist11a-int-09",
              "standard",
              "Give two benefits of the EAC common market for Kenya.",
              text([
                "access to a larger market of over 200 million people; free movement of goods, services and people; shared infrastructure and investment",
                "larger market and free movement of goods and people",
              ]),
              "Access to a larger market and free movement of goods and people",
              ["Give benefit one.", "Give benefit two."],
            ),
            q1(
              "hist11a-int-10",
              "standard",
              "Explain two challenges facing regional integration in Africa.",
              text([
                "non-tariff barriers and weak infrastructure; political differences and uneven benefits; loss of sovereignty concerns",
                "non-tariff barriers, weak infrastructure, political differences",
              ]),
              "Non-tariff barriers, weak infrastructure and political differences",
              ["Give challenge one.", "Give challenge two."],
            ),
            q1(
              "hist11a-int-11",
              "standard",
              "Describe the role of the African Union in promoting peace and development.",
              text([
                "the AU coordinates continental policies, deploys peacekeeping missions, promotes economic integration through Agenda 2063 and the African Continental Free Trade Area",
                "peacekeeping, integration policies, Agenda 2063",
              ]),
              "The AU promotes peace, integration and development through Agenda 2063",
              ["Give a peace role.", "Give a development role."],
            ),
            q1(
              "hist11a-int-12",
              "standard",
              "Explain how regional integration can promote peace.",
              text([
                "economic interdependence makes war costly; shared institutions and dialogue resolve disputes; regional bodies mediate conflicts between members",
                "interdependence and mediation reduce conflict",
              ]),
              "Economic interdependence and regional mediation reduce conflict",
              ["Explain the mechanism.", "Give an example."],
            ),
            bq({
              key: "hist11a-int-13",
              difficulty: "standard",
              prompt:
                "State two differences between the AU and the EAC.",
              answer: text([
                "AU covers the whole African continent while EAC covers only East Africa; AU is political and economic while EAC is primarily economic integration",
                "AU continental/political; EAC regional/economic",
              ]),
              finalAnswer:
                "AU is continental and political; EAC is regional and economic",
              steps: [
                ["Difference 1: scope — whole continent vs East Africa.", "Award 1 mark.", "A1"],
                ["Difference 2: focus — political and economic vs economic.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-int-14",
              "advanced",
              "Evaluate the success of the EAC as a regional integration body.",
              text([
                "successes: common market protocol, free movement of people, shared infrastructure; challenges: non-tariff barriers, uneven benefits, political tensions, slow implementation",
                "common market success but barriers remain",
              ]),
              "The EAC has advanced integration but faces barriers and uneven implementation",
              [
                "Give successes.",
                "Give challenges and judge.",
              ],
            ),
            q1(
              "hist11a-int-15",
              "advanced",
              "Discuss whether regional integration threatens national sovereignty.",
              text([
                "integration involves pooling sovereignty voluntarily — members keep national governments but share policies; concerns arise where integration is deep, but benefits often outweigh costs",
                "voluntary pooling of sovereignty with benefits",
              ]),
              "Integration pools sovereignty voluntarily and usually benefits members",
              [
                "Explain sovereignty pooling.",
                "Evaluate the concern.",
              ],
            ),
            q1(
              "hist11a-int-16",
              "foundation",
              "Explain the role of the African Continental Free Trade Area (AfCFTA).",
              text([
                "AfCFTA aims to create a single market for goods and services across Africa, boosting intra-African trade and industrialisation",
                "single African market for goods and services",
              ]),
              "AfCFTA creates a single African market to boost trade and industrialisation",
              ["Define AfCFTA.", "State its aim."],
            ),
            q1(
              "hist11a-int-17",
              "advanced",
              "Discuss the challenges of implementing regional integration in Africa.",
              text([
                "poor infrastructure and transport links; non-tariff barriers; uneven economic development; political instability; overlapping memberships; limited industrial capacity",
                "infrastructure, non-tariff barriers, uneven development, instability",
              ]),
              "Poor infrastructure, non-tariff barriers, uneven development and instability",
              [
                "Give two challenges.",
                "Suggest solutions.",
              ],
            ),
            bq({
              key: "hist11a-int-18",
              difficulty: "advanced",
              prompt:
                "To what extent has regional integration benefited Kenya? Give two benefits and two challenges.",
              answer: text([
                "benefits: access to EAC market, free movement of goods and people, shared infrastructure; challenges: competition from partner states, implementation gaps, uneven benefits",
                "market access and movement; but competition and gaps",
              ]),
              finalAnswer:
                "Integration benefits Kenya through markets but faces competition and implementation gaps",
              steps: [
                ["Benefit 1: access to the EAC common market.", "Award 1 mark.", "A1"],
                ["Benefit 2: free movement of goods and people.", "Award 1 mark.", "A1"],
                ["Challenge 1: competition from partner states' goods.", "Award 1 mark.", "A1"],
                ["Challenge 2: uneven benefits or implementation gaps.", "Award 1 mark.", "A1"],
              ],
            }),
            q1(
              "hist11a-int-19",
              "standard",
              "Explain why African countries formed regional bodies instead of a single continental government.",
              text([
                "countries preferred manageable regional cooperation over a single government; different regions have different needs; gradual integration preserves sovereignty while building trust",
                "manageable cooperation preserves sovereignty",
              ]),
              "Regional bodies allow manageable cooperation while preserving sovereignty",
              [
                "Explain the preference.",
                "Give the practical advantage.",
              ],
            ),
            q1(
              "hist11a-int-20",
              "advanced",
              "Compare the AU and ECOWAS.",
              text([
                "AU covers the whole continent with political and economic aims; ECOWAS covers West Africa with economic integration and free movement; both promote cooperation but at different scales",
                "AU continental; ECOWAS West African economic",
              ]),
              "AU is continental and political; ECOWAS is West African and economic",
              [
                "Describe the AU.",
                "Describe ECOWAS.",
              ],
            ),
            q1(
              "hist11a-int-21",
              "advanced",
              "Discuss the prospects for deeper African integration.",
              text([
                "prospects: AfCFTA, EAC federation talks, improved infrastructure; obstacles: political will, funding, capacity and uneven development",
                "AfCFTA and EAC progress but obstacles remain",
              ]),
              "Deeper integration is possible through AfCFTA and EAC but faces obstacles",
              [
                "Give prospects.",
                "Give obstacles.",
              ],
            ),
            q1(
              "hist11a-int-22",
              "advanced",
              "Explain how regional integration can help resolve conflicts in Africa.",
              text([
                "regional bodies like IGAD and the AU mediate disputes, deploy peacekeepers and create economic interdependence that makes war costly",
                "mediation, peacekeeping and interdependence",
              ]),
              "Regional bodies mediate conflicts and create interdependence",
              [
                "Give a mechanism.",
                "Give an example body.",
              ],
            ),
            q1(
              "hist11a-int-23",
              "advanced",
              "Evaluate whether Kenya should deepen its EAC integration.",
              text([
                "pros: larger market, investment, infrastructure; cons: competition, sovereignty concerns, uneven benefits; a balanced approach is needed",
                "deeper integration offers markets but brings competition",
              ]),
              "Deeper EAC integration offers markets but brings competition and sovereignty concerns",
              [
                "Give reasons for.",
                "Give reasons against and judge.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
